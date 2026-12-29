from fastapi import APIRouter
from app.core.config import get_settings
from app.models.entities import VerificationStatus
from app.schemas.common import HealthResponse

router = APIRouter(tags=['health'])


@router.get('/health', response_model=HealthResponse)
async def health_check() -> HealthResponse:
    settings = get_settings()
    return HealthResponse(
        status='ok',
        database_status=VerificationStatus.disconnected if settings.database_configured else VerificationStatus.unavailable,
        mqtt_status=VerificationStatus.disconnected if settings.mqtt_configured else VerificationStatus.unavailable,
        storage_status=VerificationStatus.disconnected if settings.object_storage_configured else VerificationStatus.unavailable,
    )
