from typing import Tuple
from argon2.exceptions import VerifyMismatchError, VerificationError
from argon2 import PasswordHasher

from config import get_settings


# Config Argon2 (adapte les paramètres selon tes besoins de sécurité)
ph = PasswordHasher(
    time_cost=3,  # Augmente pour plus de sécurité (mais impacte les perf)
    memory_cost=65536,  # 64MB
    parallelism=4,  # Nombre de threads
    hash_len=32,  # Longueur du hash
    salt_len=16,  # Longueur du salt
)


def _get_env_credentials() -> Tuple[str, str]:
    """Récupère les hashs depuis .env"""
    username_hash = get_settings().USER_HASH
    password_hash = get_settings().PASSWORD_HASH
    if not username_hash or not password_hash:
        raise ValueError("USER_HASH et PASSWORD_HASH doivent être dans .env")
    return username_hash, password_hash


def verify_credentials(username: str, password: str) -> bool:
    """Vérifie les credentials contre les hashs stockés"""
    try:
        stored_username_hash, stored_password_hash = _get_env_credentials()
    except ValueError as e:
        raise RuntimeError("Configuration manquante") from e

    try:
        # Vérifie le username (hashé avec un salt fixe pour reprodutibilité)
        ph.verify(stored_username_hash, username)
        # Vérifie le password
        ph.verify(stored_password_hash, password)
        return True
    except (VerifyMismatchError, VerificationError):
        return False


def generate_env_credentials(username: str, password: str) -> Tuple[str, str]:
    """Génère les hashs pour .env (à exécuter une seule fois)"""
    # Hash le username avec un salt fixe pour reprodutibilité
    username_hash = ph.hash(username, salt="fixed_salt_for_username".encode())
    # Hash le password (salt aléatoire par défaut)
    password_hash = ph.hash(password)
    return username_hash, password_hash
