from app.schemas.telemetry import TelemetryIn


class TelemetryService:
    """Persistence is intentionally unavailable until a configured database and registered device exist."""

    def validate_ingest_payload(self, payload: TelemetryIn) -> TelemetryIn:
        if payload.integrity.verification_status.value == 'real' and not payload.integrity.device_or_api_identity:
            raise ValueError('Real telemetry requires a device or API identity.')
        return payload
