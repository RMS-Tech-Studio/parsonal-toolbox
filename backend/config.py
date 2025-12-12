from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "RMS Toolbox API"
    APP_ENV: str = "dev"
    DEBUG: bool = True

    DATABASE_URL: str

    SECRET_KEY: str
    ALGORITHM: str = "HS256"

    ACCESS_TOKEN_EXPIRE_MINUTES: int = 15
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    CORS_ORIGINS: str = ""
    
    MASTER_PASSWORD_HASH: str
    API_TOKEN: str

    class Config:
        env_file = ".env"


settings = Settings()
