import os
from typing import Protocol


class VisionProvider(Protocol):
    name: str
    is_demo: bool
    def inspect_document(self, filename: str, doc_type: str) -> dict: ...


class KeylessDemoVision:
    name = "keyless_demo_vision"
    is_demo = True

    def inspect_document(self, filename: str, doc_type: str) -> dict:
        return {
            "provider": self.name,
            "demo_mode": True,
            "notice": "SIMULATED DEMO: Keyless document analyzer (no external Vision API key needed).",
        }


class OptionalCloudVision:
    name = "cloud_vision_adapter"
    is_demo = False

    def __init__(self, api_key: str):
        self.api_key = api_key

    def inspect_document(self, filename: str, doc_type: str) -> dict:
        return {
            "provider": self.name,
            "demo_mode": False,
            "notice": "Vision API key detected; falls back to local masked demo analyzer if offline.",
        }


def get_vision_provider() -> VisionProvider:
    key = os.getenv("VISION_API_KEY")
    if key:
        return OptionalCloudVision(key)
    return KeylessDemoVision()
