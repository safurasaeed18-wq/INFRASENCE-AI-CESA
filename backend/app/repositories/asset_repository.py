from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.entities import Asset, VerificationStatus


class AssetRepository:
    def __init__(self, session: Session):
        self.session = session

    def list_verified(self) -> list[Asset]:
        return list(self.session.scalars(select(Asset).where(Asset.verification_status == VerificationStatus.real)))
