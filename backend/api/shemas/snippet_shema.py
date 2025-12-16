from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field, ConfigDict, field_validator
from enum import Enum

# --- Énumération des tags (identique à ton modèle SQLAlchemy) ---
class SnippetTag(str, Enum):
    TERMINAL_POWERSHELL = "terminal_powershell"
    TERMINAL_LINUX = "terminal_linux"
    GIT = "git"
    COMPONENTS = "components"
    PYTHON = "python"
    TYPESCRIPT = "typescript"
    DOCKER = "docker"
    PME = "pme"
    NGINX = "nginx"
    AUTRE = "autre"

# --- Schéma de base (champs communs) ---
class SnippetBase(BaseModel):
    title: str = Field(..., min_length=3, max_length=100, examples=["Python List Comprehension"])
    description: Optional[str] = Field(None, max_length=500, examples=["How to use list comprehension in Python"])
    code: str = Field(..., examples=["[x**2 for x in range(10)]"])
    tags: List[SnippetTag] = Field(default_factory=list, examples=[["python"]])

    @field_validator("tags")
    def validate_tags(cls, v: List[str]) -> List[str]:
        """Valide que tous les tags sont dans SnippetTag."""
        for tag in v:
            if tag not in {t.value for t in SnippetTag}:
                raise ValueError(f"Tag invalide: {tag}. Tags autorisés: {[t.value for t in SnippetTag]}")
        return v

# --- Schéma pour la création (POST) ---
class SnippetCreate(SnippetBase):
    pass  # Héritage pur (tous les champs sont obligatoires sauf description)

# --- Schéma pour la réponse (GET) ---
class SnippetOut(SnippetBase):
    id: int = Field(..., examples=[1])
    is_active: bool = Field(..., examples=[True])
    slug: str = Field(..., examples=["python-list-comprehension"])
    created_at: datetime = Field(..., examples=["2023-01-01T12:00:00"])
    updated_at: Optional[datetime] = Field(None, examples=["2023-01-02T10:00:00"])
    deleted_at: Optional[datetime] = Field(None, examples=[None])

    model_config = ConfigDict(from_attributes=True)  # Compatible avec ORM mode

# --- Schéma pour les mises à jour partielles (PATCH) ---
class SnippetUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=3, max_length=100, examples=["New Title"])
    description: Optional[str] = Field(None, max_length=500, examples=["New description"])
    code: Optional[str] = Field(None, examples=["new_code = 'hello'"])
    tags: Optional[List[SnippetTag]] = Field(None, examples=[["docker", "nginx"]])
    is_active: Optional[bool] = Field(None, examples=[False])

    @field_validator("tags")
    def validate_tags(cls, v: Optional[List[str]]) -> Optional[List[str]]:
        if v is None:
            return None
        for tag in v:
            if tag not in {t.value for t in SnippetTag}:
                raise ValueError(f"Tag invalide: {tag}")
        return v

# --- Schéma pour les filtres de recherche (query params) ---
class SnippetFilter(BaseModel):
    tag: Optional[SnippetTag] = Field(None, examples=["python"])
    is_active: Optional[bool] = Field(None, examples=[True])
    search: Optional[str] = Field(None, min_length=1, examples=["list"])
    limit: int = Field(10, ge=1, le=100, examples=[10])
    offset: int = Field(0, ge=0, examples=[0])
