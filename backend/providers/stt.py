import os
from typing import Protocol


class STTProvider(Protocol):
    name: str
    def transcribe_meta(self, language_code: str) -> dict: ...


class BrowserKeylessSTT:
    name = "browser_speech_recognition"

    def transcribe_meta(self, language_code: str) -> dict:
        return {
            "provider": self.name,
            "mode": "keyless_demo",
            "language": language_code,
            "note": "Uses browser Web Speech API with full text input fallback.",
        }


class BhashiniSTT:
    name = "bhashini_asr"

    def __init__(self, api_key: str):
        self.api_key = api_key

    def transcribe_meta(self, language_code: str) -> dict:
        return {
            "provider": self.name,
            "mode": "configured",
            "language": language_code,
            "note": "Bhashini ASR key detected; falls back to browser SpeechRecognition if unreachable.",
        }


def get_stt_provider() -> STTProvider:
    key = os.getenv("BHASHINI_API_KEY")
    if key:
        return BhashiniSTT(key)
    return BrowserKeylessSTT()
