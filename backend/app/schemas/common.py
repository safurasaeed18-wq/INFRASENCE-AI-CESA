from datetime import datetime
from pydantic import BaseModel, Field, model_validator
from app.models.entities import VerificationStatus


class DataIntegrityMetadata(BaseModel):
    source: str = Field(min_length=1, max_length=255)
    asset_id: str
    timestamp: datetime
    unit: str = Field(min_length=1, max_length=48)
    verification_status: VerificationStatus
    freshness_status: VerificationStatus
    device_or_api_identity: str | None = Field(default=None, max_length=255)
    verified_at: datetime | None = None

    @model_validator(mode='after')
    def require_provenance_for_real_data(self):
        if self.verification_status is VerificationStatus.real and (not self.device_or_api_identity or not self.verified_at):
            raise ValueError('Real data requires a device or API identity and verification timestamp.')
        return self


class HealthResponse(BaseModel):
    status: str
    database_status: VerificationStatus
    mqtt_status: VerificationStatus
    storage_status: VerificationStatus
