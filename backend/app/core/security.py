from dataclasses import dataclass
from fastapi import HTTPException, status


@dataclass(frozen=True)
class Principal:
    subject: str
    roles: tuple[str, ...] = ()


async def require_authenticated_principal() -> Principal:
    """Authentication boundary for a future OIDC/JWT integration; no identity is fabricated."""
    raise HTTPException(status_code=status.HTTP_501_NOT_IMPLEMENTED, detail='Authentication provider is not configured.')
