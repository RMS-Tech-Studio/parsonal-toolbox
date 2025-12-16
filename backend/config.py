# backend/config.py
from pydantic_settings import BaseSettings
from pydantic import PostgresDsn, ConfigDict
from typing import List
from functools import lru_cache
import os
from dotenv import load_dotenv

from pathlib import Path
import stat

class Settings(BaseSettings):
    # Base de données
    DATABASE_URL: PostgresDsn = "postgresql://postgres:postgres@db:5432/rms_toolbox"
    POSTGRES_DB: str
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str

    # Authentification
    SECRET_KEY: str = "very_long_secret_key"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 15
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # use data
    USER_HASH: str
    PASSWORD_HASH: str
    # Debug/CORS
    DEBUG: bool = False
    CORS_ORIGINS: List[str] = ["http://localhost:3000"]

    model_config = ConfigDict(
        env_file="../.env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False
    )

@lru_cache()
def get_settings():
    return Settings()

def debug_env_config():
    """Affiche toutes les informations de débogage pour la configuration"""
    print("="*60)
    print("DEBUT DU DEBUG DE LA CONFIGURATION")
    print("="*60)

    # 1. Chemin du fichier .env
    env_path = Path(__file__).resolve().parents[1] / ".env"
    load_dotenv(env_path)
    
    print(f"1. Chemin absolu du .env: {env_path}")
    print(f"   Existe: {env_path.exists()}")
    if env_path.exists():
        print(f"   Permissions: {stat.filemode(env_path.stat().st_mode)}")
        print(f"   Taille: {env_path.stat().st_size} octets")

        # 2. Contenu brut du .env
        print("\n2. Contenu brut du .env:")
        try:
            with open(env_path, "r", encoding="utf-8") as f:
                env_content = f.read()
                for i, line in enumerate(env_content.splitlines(), 1):
                    print(f"   {i:2d}: {line}")
        except Exception as e:
            print(f"   ERREUR: Impossible de lire le fichier: {e}")
    else:
        print("   ERREUR: Le fichier .env est introuvable!")

    # 3. Variables d'environnement actuelles
    print("\n3. Variables d'environnement disponibles:")
    settings = get_settings()
    for name, value in settings.model_dump().items():
        env_value = os.environ.get(name)
        status = " CHARGE" if env_value else " DEFAUT"
        print(f"   {status} {name}: {value}")

    # 4. Vérification des variables manquantes
    missing_vars = []
    for name in settings.model_dump().keys():
        if name not in os.environ:
            missing_vars.append(name)

    print(f"\n4. Variables manquantes dans l'environnement: {missing_vars}")

    # 5. Chemin de travail actuel
    print(f"\n5. Répertoire de travail actuel: {os.getcwd()}")
    print(f"   Chemin absolu de ce fichier: {Path(__file__).resolve()}")

    print("\n" + "="*60)
    print("FIN DU DEBUG DE LA CONFIGURATION")
    print("="*60)

if __name__ == "__main__":
    debug_env_config()
