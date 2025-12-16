from sqlalchemy.ext.asyncio import (
    create_async_engine,
    AsyncSession,
    async_scoped_session,
)
from sqlalchemy.orm import declarative_base, sessionmaker
from sqlalchemy import MetaData
from typing import AsyncGenerator
from config import get_settings

# Chargement des variables d'environnement (pour les creds DB)

# Configuration de la base de données (Postgres avec AsyncPG)
engine = create_async_engine(
    str(get_settings().DATABASE_URL), echo=False, pool_pre_ping=True
)  # `echo=True` pour debug si besoin

# Factory pour les sessions (avec scope async pour éviter les fuites)
async_session = sessionmaker(
    engine,
    expire_on_commit=False,
    class_=AsyncSession,
)
Session = async_scoped_session(
    async_session, scopefunc=lambda: None
)  # Scope global pour simplifier (à ajuster si besoin de scope par request)

# Base pour les modèles (avec AsyncAttrs pour le support async)
Base = declarative_base()
metadata = MetaData()


# Fonction pour initialiser la DB (création des tables)
async def init_db() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("Database initialized (tables created if not exist)")


# Générateur pour gérer les sessions de manière propre (avec try/finally intégré)
async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with Session() as session:
        try:
            yield session
            await session.commit()  # Commit explicite si tout va bien
        except Exception as e:
            await session.rollback()  # Rollback en cas d'erreur
            raise e
        finally:
            await session.close()  # Fermeture propre de la session
