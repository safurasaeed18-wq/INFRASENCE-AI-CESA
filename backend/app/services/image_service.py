from fastapi import UploadFile
from app.core.config import Settings


ALLOWED_IMAGE_TYPES = {'image/jpeg', 'image/png', 'image/webp'}


class ImageService:
    def __init__(self, settings: Settings):
        self.settings = settings

    async def validate_upload(self, file: UploadFile) -> None:
        if file.content_type not in ALLOWED_IMAGE_TYPES:
            raise ValueError('Only JPEG, PNG, and WebP images are accepted.')
        content = await file.read(self.settings.max_upload_bytes + 1)
        await file.seek(0)
        if not content or len(content) > self.settings.max_upload_bytes:
            raise ValueError('Image is empty or exceeds the configured upload limit.')
