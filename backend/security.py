from passlib.context import CryptContext
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from config import settings

pwd_context = CryptContext(
    schemes=["argon2"],
    deprecated="auto"
)

security = HTTPBearer()


def verify_password(plain_password: str) -> bool:
    return pwd_context.verify(
        plain_password,
        settings.MASTER_PASSWORD_HASH
    )


def require_api_token(
    credentials: HTTPAuthorizationCredentials = Depends(security),
):
    if credentials.credentials != settings.API_TOKEN:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing API token"
        )
