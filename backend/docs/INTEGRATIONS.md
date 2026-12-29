# Real-data integration plan

1. Register each infrastructure asset from an authoritative registry. Store geometry only after source and verification time are recorded.
2. Register every physical device with its immutable external identifier and asset association.
3. Connect the MQTT consumer only with broker credentials stored in backend environment variables or a secret manager.
4. Validate message schema, device identity, timestamp, unit, and freshness before persisting telemetry.
5. Mark devices `disconnected` or `stale` from actual last-seen/freshness rules; never infer `real` from a UI timer.
6. Store image bytes in approved object storage, image metadata in PostgreSQL, and invoke a reviewed computer-vision service asynchronously. Persist only actual model output with model version and review metadata.
