from pydantic import BaseModel, field_validator
from typing import Optional

# --- Request Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    username: Optional[str] = None

class UserLogin(BaseModel):
    username: str
    password: str

    @field_validator("username")
    def username_not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Username cannot be empty")
        return v

    @field_validator("password")
    def password_min_length(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters")
        return v

# --- Response Schemas ---
class UserOut(BaseModel):
    username: str
    is_active: bool

    class Config:
        from_attributes = True  # Compatible avec ORM (SQLAlchemy)

class Message(BaseModel):
    detail: str
