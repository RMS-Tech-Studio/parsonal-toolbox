# backend/create_tables.py
from sqlalchemy import create_engine
from dotenv import load_dotenv
import os

# Charge explicitement le .env
load_dotenv()

from config import settings
from models.model import Base

def create_tables():
    engine = create_engine(settings.DATABASE_URL)
    Base.metadata.create_all(bind=engine)
    print("✅ Tables créées avec succès")

if __name__ == "__main__":
    create_tables()
