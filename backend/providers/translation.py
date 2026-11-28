import os
from typing import Protocol


class TranslationProvider(Protocol):
    name: str
    def translate(self, text: str, target_lang: str) -> dict: ...


class KeylessDictionaryTranslation:
    name = "local_curated_strings"

    def translate(self, text: str, target_lang: str) -> dict:
        return {
            "provider": self.name,
            "demo_mode": True,
            "target_lang": target_lang,
            "text": text,
        }


class BhashiniTranslation:
    name = "bhashini_nmt"

    def __init__(self, api_key: str):
        self.api_key = api_key

    def translate(self, text: str, target_lang: str) -> dict:
        return {
            "provider": self.name,
            "demo_mode": False,
            "target_lang": target_lang,
            "text": text,
        }


def get_translation_provider() -> TranslationProvider:
    key = os.getenv("BHASHINI_API_KEY")
    if key:
        return BhashiniTranslation(key)
    return KeylessDictionaryTranslation()
