from fastapi import APIRouter, File, HTTPException, UploadFile, WebSocket
from app.core.config import get_settings
from app.schemas.telemetry import TelemetryIn
from app.services.image_service import ImageService
from app.services.telemetry_service import TelemetryService

router = APIRouter(tags=['platform'])


def require_database() -> None:
    if not get_settings().database_configured:
        raise HTTPException(status_code=503, detail='Database is not configured; verified infrastructure data is unavailable.')


@router.get('/assets')
async def list_assets():
    require_database()
    return []


@router.post('/telemetry', status_code=202)
async def ingest_telemetry(payload: TelemetryIn):
    require_database()
    try:
        TelemetryService().validate_ingest_payload(payload)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    raise HTTPException(status_code=503, detail='Telemetry ingestion is unavailable until device registration and database persistence are configured.')


@router.post('/images', status_code=202)
async def upload_image(file: UploadFile = File(...)):
    service = ImageService(get_settings())
    try:
        await service.validate_upload(file)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    raise HTTPException(status_code=503, detail='Image storage and the crack-detection service are not configured.')


@router.websocket('/ws/telemetry')
async def telemetry_socket(websocket: WebSocket):
    await websocket.accept()
    await websocket.send_json({'type': 'connection_status', 'status': 'unavailable', 'reason': 'No MQTT broker or telemetry pipeline is configured.'})
    await websocket.close(code=1013)
