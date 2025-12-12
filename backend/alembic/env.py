from logging.config import fileConfig
from alembic import context
from sqlalchemy import engine_from_config, pool

from config import settings
from models.model import Base, Snippet  # ← IMPORT EXPLICITE

config = context.config

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

target_metadata = Base.metadata
