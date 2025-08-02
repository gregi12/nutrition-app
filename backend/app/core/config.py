from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    database_url: str = "postgresql://nutrition_user:password@localhost/nutrition_app"
    secret_key: str = "your-secret-key-here-change-in-production"
    openai_api_key: str = "your-openai-api-key-here"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    
    class Config:
        env_file = ".env"

settings = Settings()