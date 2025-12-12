from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.sql import func
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class Snippet(Base):
    __tablename__ = "snippets"

    id = Column(Integer, primary_key=True)

    title = Column(String(255), nullable=False, index=True)
    description = Column(Text)
    content = Column(Text, nullable=False)

    snippet_type = Column(String(50), nullable=False, index=True)
    language = Column(String(50), index=True)
    framework = Column(String(50), index=True)
    os = Column(String(50))

    tags = Column(ARRAY(String), default=list)

    danger_level = Column(String(20), default="safe")
    is_favorite = Column(Boolean, default=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )
