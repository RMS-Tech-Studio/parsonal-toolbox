from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class SnippetBase(BaseModel):
    title: str
    description: Optional[str] = None
    content: str

    snippet_type: str
    language: Optional[str] = None
    framework: Optional[str] = None
    os: Optional[str] = None

    tags: List[str] = []
    danger_level: str = "safe"
    is_favorite: bool = False


class SnippetCreate(SnippetBase):
    pass


class SnippetUpdate(SnippetBase):
    pass


class SnippetRead(SnippetBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        orm_mode = True
