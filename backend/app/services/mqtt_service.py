from app.core.config import Settings


class MqttService:
    """Connection boundary only. A broker connection is never represented as active unless configured and established."""
    def __init__(self, settings: Settings):
        self.settings = settings

    @property
    def is_configured(self) -> bool:
        return self.settings.mqtt_configured
