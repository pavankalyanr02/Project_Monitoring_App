import os
from pathlib import Path
from pydantic_settings import BaseSettings

BACKEND_DIR = Path(__file__).resolve().parents[1]
PROJECT_ROOT = BACKEND_DIR.parent

class Settings(BaseSettings):
    # App Settings
    APP_NAME: str = "PAIMANA Project Monitoring API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    HOST: str = "0.0.0.0"
    PORT: int = 5000

    # PostgreSQL Database
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "Rahul0103"
    POSTGRES_HOST: str = "localhost"
    POSTGRES_PORT: int = 5432
    POSTGRES_DB: str = "paimana_db"
    DATABASE_URL: str = "postgresql+psycopg2://postgres:Rahul0103@localhost:5432/paimana_db"

    # JWT Settings
    SECRET_KEY: str = "paimana_infrastructure_monitoring_super_secret_jwt_key_2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

    # CORS
    CORS_ORIGINS: str = "http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173,http://127.0.0.1:3000,*"

    # Paths
    PROJECT_ROOT_PATH: Path = PROJECT_ROOT
    DATA_PATH: Path = PROJECT_ROOT / "Data"
    PAIMANA_CSV_PATH: Path = PROJECT_ROOT / "Data" / "processed_paimana_projects.csv"
    ML_PATH: Path = PROJECT_ROOT / "ml"
    AI_PATH: Path = PROJECT_ROOT / "ai"

    # Optional AI / LLM
    GROQ_API_KEY: str = ""
    GROQ_MODEL: str = "llama-3.1-8b-instant"

    class Config:
        env_file = str(BACKEND_DIR / ".env")
        env_file_encoding = "utf-8"
        extra = "allow"

    def get_cors_origins(self) -> list[str]:
        if self.CORS_ORIGINS == "*":
            return ["*"]
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]

settings = Settings()
