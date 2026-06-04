from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    JWT_SECRET: str
    JWT_REFRESH_SECRET: str
    DB_URL: str
    PORT: int = 8080

    class Config:
        env_file = ".env"


settings = Settings()