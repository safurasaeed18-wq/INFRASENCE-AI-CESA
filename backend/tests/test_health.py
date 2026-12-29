from fastapi.testclient import TestClient
from app.main import app


def test_health_reports_unavailable_external_dependencies_without_fabricating_connections():
    response = TestClient(app).get('/api/v1/health')
    assert response.status_code == 200
    payload = response.json()
    assert payload['status'] == 'ok'
    assert payload['database_status'] == 'unavailable'
    assert payload['mqtt_status'] == 'unavailable'


def test_unconfigured_assets_endpoint_returns_service_unavailable():
    response = TestClient(app).get('/api/v1/assets')
    assert response.status_code == 503
    assert response.json()['error']['code'] == 'request_error'
