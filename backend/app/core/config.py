from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = 'development'
    database_url: str | None = None
    backend_cors_origins: list[str] = ['http://localhost:5173']
    mqtt_broker_url: str | None = None
    mqtt_username: str | None = None
    mqtt_password: str | None = None
    object_storage_bucket: str | None = None
    max_upload_bytes: int = 10 * 1024 * 1024
    oidc_issuer_url: str | None = None
    oidc_audience: str | None = None

    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')

    @property
    def database_configured(self) -> bool:
        return bool(self.database_url)

    @property
    def mqtt_configured(self) -> bool:
        return bool(self.mqtt_broker_url)

    @property
    def object_storage_configured(self) -> bool:
        return bool(self.object_storage_bucket)


@lru_cache
def get_settings() -> Settings:
    return Settings()
