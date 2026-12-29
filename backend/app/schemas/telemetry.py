from pydantic import BaseModel, Field
from app.schemas.common import DataIntegrityMetadata


class TelemetryIn(BaseModel):
    metric: str = Field(min_length=1, max_length=120)
    value: float
    integrity: DataIntegrityMetadata
