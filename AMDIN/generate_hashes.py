from backend.core.security import generate_env_credentials

username = "X"  # Remplace
password = "x"  # Remplace

username_hash, password_hash = generate_env_credentials(username, password)
print(f"ADMIN_USERNAME_HASH={username_hash}")
print(f"ADMIN_PASSWORD_HASH={password_hash}")
