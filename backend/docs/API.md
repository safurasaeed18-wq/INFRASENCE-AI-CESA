# INFRASENCE AI API foundation

Run locally after configuring a Python virtual environment and installing `requirements.txt`:

```bash
uvicorn app.main:app --reload
```

OpenAPI is available at `/docs`; the API base path is `/api/v1`.

| Endpoint | Current behavior |
| --- | --- |
| `GET /health` | Reports API health and truthful database/MQTT/storage availability. |
| `GET /assets` | Returns `503` until a configured database contains verified assets. |
| `POST /telemetry` | Validates integrity metadata but does not ingest without a database and registered device pipeline. |
| `POST /images` | Validates file type/size but returns `503` until storage and a reviewed image workflow are configured. |
| `WS /ws/telemetry` | Explicitly returns `unavailable` until MQTT ingestion is configured. |

No endpoint emits simulated measurements, coordinates, detections, or device connections.
