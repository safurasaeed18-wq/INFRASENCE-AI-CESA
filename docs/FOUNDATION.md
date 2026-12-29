# Foundation conventions

## Data status

Every displayed dataset must have one of: `real`, `demo`, `disconnected`, `stale`, or `unavailable`.

- `real` requires a named source and a verification timestamp.
- `demo` is illustrative only and must never be represented as live.
- `disconnected` means a registered device is not connected.
- `stale` means available data exceeded the configured freshness threshold.
- `unavailable` means the configured source supplied no data.

The frontend does not infer a `real` status. The backend must provide provenance and verification metadata.
