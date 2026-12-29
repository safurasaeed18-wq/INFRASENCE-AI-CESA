from datetime import datetime, timezone
import pytest
from app.schemas.common import DataIntegrityMetadata
from app.schemas.telemetry import TelemetryIn
from app.services.telemetry_service import TelemetryService


def test_real_telemetry_requires_source_identity_and_verification_timestamp():
    with pytest.raises(ValueError, match='device or API identity and verification timestamp'):
        TelemetryIn(metric='vibration', value=2.1, integrity=DataIntegrityMetadata(source='gateway', asset_id='asset-1', timestamp=datetime.now(timezone.utc), unit='mm/s', verification_status='real', freshness_status='real'))
