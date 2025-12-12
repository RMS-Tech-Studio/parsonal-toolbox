from fastapi import APIRouter, HTTPException, status, Depends

from schemas.auth import LoginRequest, LoginResponse
from security import verify_password, require_api_token
from config import settings

router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)


@router.post(
    "/login",
    response_model=LoginResponse,
    status_code=status.HTTP_200_OK
)
def login(data: LoginRequest):
    if not verify_password(data.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    return LoginResponse(
        access_token=settings.API_TOKEN
    )


@router.get(
    "/me",
    dependencies=[Depends(require_api_token)],
    status_code=status.HTTP_200_OK
)
def me():
    return {
        "authenticated": True
    }
