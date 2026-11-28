import os
from typing import Protocol


class TTSProvider(Protocol):
    name: str
    def synthesize_meta(self, text: str, language_code: str) -> dict: ...


class BrowserKeylessTTS:
    name = "browser_speech_synthesis"

    def synthesize_meta(self, text: str, language_code: str) -> dict:
        return {
            "provider": self.name,
            "mode": "keyless_demo",
            "language": language_code,
            "note": "Uses browser speechSynthesis with speed controls (0.75x, 1x, 1.25x).",
        }


class BhashiniTTS:
    name = "bhashini_tts"

    def __init__(self, api_key: str):
        self.api_key = api_key

    def synthesize_meta(self, text: str, language_code: str) -> dict:
        return {
            "provider": self.name,
            "mode": "configured",
            "language": language_code,
            "note": "Bhashini TTS key detected; falls back to browser speechSynthesis if unreachable.",
        }


def get_tts_provider() -> TTSProvider:
    key = os.getenv("BHASHINI_API_KEY")
    if key:
        return BhashiniTTS(key)
    return BrowserKeylessTTS()
