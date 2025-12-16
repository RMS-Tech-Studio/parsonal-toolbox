from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
    Index,
    func,
)
from sqlalchemy.sql import expression
from sqlalchemy.dialects.postgresql import ARRAY
from data.db import Base
from enum import Enum as PyEnum

# Énumération pour les tags (pour éviter les doublons et faciliter les requêtes)
class SnippetTag(str, PyEnum):
    TERMINAL_POWERSHELL = "terminal_powershell"
    TERMINAL_LINUX = "terminal_linux"
    GIT = "git"
    COMPONENTS = "components"
    PYTHON = "python"
    TYPESCRIPT = "typescript"
    DOCKER = "docker"
    NGINX = "nginx"
    AUTRE = "autre"  # Tag par défaut si besoin

# Modèle SQLAlchemy
class Snippet(Base):
    __tablename__ = "snippets"
    __table_args__ = (
        Index("idx_snippet_slug", "slug", unique=True),  # Index unique pour le slug
        Index("idx_snippet_tags", "tags", postgresql_using="gin"),  # Index GIN pour les recherches sur les tags (Postgres)
    )

    id = Column(Integer, primary_key=True, index=True)
    is_active = Column(Boolean, server_default=expression.true(), nullable=False)
    title = Column(String(100), nullable=False)
    description = Column(String(500), nullable=True)
    code = Column(Text, nullable=False)  # Text pour du code potentiellement long
    slug = Column(String(150), unique=True, nullable=False)  # URL-friendly (ex: "python-list-comprehension")
    tags = Column(ARRAY(String(50)), server_default="{}", nullable=False)  # Tableau de tags (Postgres ARRAY)
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    updated_at = Column(DateTime, onupdate=func.now(), nullable=True)
    deleted_at = Column(DateTime, nullable=True)  # Soft delete

    # Méthode pour générer un slug automatique (à appeler avant l'insertion)
    def generate_slug(self) -> None:
        from slugify import slugify  # `pip install python-slugify`
        self.slug = slugify(self.title, lowercase=True, max_length=150)

