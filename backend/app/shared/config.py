"""Configuration de l'application, lue depuis les variables d'environnement."""
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://escape:escape@localhost:5432/escape_game"
    cors_origins: list[str] = ["http://localhost:5173"]


settings = Settings()
