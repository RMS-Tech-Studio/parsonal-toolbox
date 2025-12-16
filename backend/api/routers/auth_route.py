from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from typing import Annotated

from core.security import verify_credentials
from api.shemas.auth_shema import Token, UserOut, Message
from core.deps import (
    create_access_token,
    get_current_user,
    TokenData,
)
from config import get_settings

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/login",
    response_model=Token,
    responses={
        401: {"model": Message, "description": "Invalid credentials"},
        422: {"model": Message, "description": "Validation error"},
    },
)
async def login_for_access_token(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
) -> Token:
    """
    OAuth2 compatible token login, returns JWT.
    - **username**: Admin username (from .env)
    - **password**: Admin password (from .env)
    """
    if not verify_credentials(form_data.username, form_data.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token_expires = timedelta(minutes=get_settings().ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": form_data.username},
        expires_delta=access_token_expires,
    )
    return {
        "access_token": access_token,
        "token_type": "bearer",
    }


@router.get(
    "/me",
    response_model=UserOut,
    responses={
        401: {"model": Message, "description": "Not authenticated"},
        403: {"model": Message, "description": "Not authorized"},
    },
)
async def read_users_me(
    current_user: Annotated[TokenData, Depends(get_current_user)],
) -> UserOut:
    """
    Get current user info (protected route, requires valid JWT).
    """
    return UserOut(
        username=current_user.username,
        is_active=True,
    )


@router.post(
    "/logout",
    response_model=Message,
    responses={
        200: {"model": Message, "description": "Logout successful"},
    },
)
async def logout() -> Message:
    """
    Client-side token invalidation (JWT is stateless, so this is just a placeholder).
    In a real app, you'd need a token blacklist (Redis recommended).
    """
    return {"detail": "Logout successful (clear token client-side)"}
