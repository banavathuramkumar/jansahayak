import json
import re
from pathlib import Path
from typing import Optional

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
LANGUAGES_FILE = DATA_DIR / "languages.json"
STRINGS_DIR = DATA_DIR / "strings"

SCRIPT_RANGES = [
    ("te", re.compile(r"[\u0C00-\u0C7F]"), "Telugu"),
    ("ta", re.compile(r"[\u0B80-\u0BFF]"), "Tamil"),
    ("kn", re.compile(r"[\u0C80-\u0CFF]"), "Kannada"),
    ("ml", re.compile(r"[\u0D00-\u0D7F]"), "Malayalam"),
    ("bn", re.compile(r"[\u0980-\u09FF]"), "Bengali"),
    ("gu", re.compile(r"[\u0A80-\u0AFF]"), "Gujarati"),
    ("pa", re.compile(r"[\u0A00-\u0A7F]"), "Gurmukhi"),
    ("or", re.compile(r"[\u0B00-\u0B7F]"), "Odia"),
    ("ur", re.compile(r"[\u0600-\u06FF]"), "Arabic"),
    ("sat", re.compile(r"[\u1C50-\u1C7F]"), "Ol Chiki"),
    ("mni", re.compile(r"[\uABC0-\uABFF]"), "Meitei"),
    # Devanagari shared by Hindi, Marathi, Nepali, Maithili, etc.
    ("devanagari", re.compile(r"[\u0900-\u097F]"), "Devanagari"),
]

MARATHI_HINTS = {"माझ्या", "तुम्ही", "आहे", "आहेत", "नाही", "मला", "शेतकरी", "कागदपत्रे", "हवी", "काय", "कसे"}
STRONG_HINGLISH_HINTS = {
    "mujhe", "kaise", "milega", "milta", "chahiye", "batao", "bataiye", "bataye",
    "nahi", "kya", "sarkari", "jankari", "patrata", "dastavez",
    "samjhao", "sunao", "namaste", "dhanyawad", "shukriya", "madad", "sahayata",
    "kijiye", "karna", "khata", "kagaz", "paisa", "paise", "kheti", "vriddha", "vidhwa",
}
HINGLISH_HINTS = STRONG_HINGLISH_HINTS | {
    "kisan", "yojana", "mera", "meri", "mere", "hai", "hain", "hoon", "hum", "aap", "tum",
    "ko", "ka", "ki", "ke", "se", "mein", "par", "aur", "kab", "kahan", "kaun",
    "kitna", "kitni", "ghar", "karo", "bolo", "accha", "theek", "bahut", "thoda", "haan",
}
TENGLISH_HINTS = {
    "naku", "naaku", "meeru", "nenu", "rythu", "raithu", "cheppandi", "cheyandi",
    "cheyali", "kavali", "kaavali", "ela", "enti", "emi", "ekkada", "eppudu", "evaru",
    "enduku", "paddhati", "dabbulu", "ekkuva", "artham", "namaskaram", "dhanyavadalu",
    "pathakam", "pathakalu", "sahayam", "prabhutvam", "arhatalu", "vastundi", "undi",
    "ledu", "ivvandi", "chudandi", "teliyadu", "illu", "bharosa",
}
TANGLISH_HINTS = {
    "enakku", "vivasayi", "thittam", "eppadi", "sollunga", "venum", "panam", "mudiyum",
    "enna", "enga", "eppo", "yaaru", "nandri", "vanakkam", "udavi", "arasan", "veedu",
}
KANGLISH_HINTS = {
    "nanage", "nanna", "nimma", "hege", "yavaga", "elli", "yaaru", "beku", "heli",
    "maadi", "raitharu", "yojane", "sahaya", "hana", "mane", "namaskara", "dhanyavadagalu",
}
MARATHI_ROMAN_HINTS = {
    "mala", "mazha", "maza", "tumhi", "aahe", "aahet", "kase", "kasa", "sheti",
    "shetkari", "kagazpatre", "havi", "have", "namaskar", "madat",
}


def load_languages() -> list[dict]:
    with open(LANGUAGES_FILE, "r", encoding="utf-8") as f:
        return json.load(f)["languages"]


def get_language_entry(code: str) -> Optional[dict]:
    for entry in load_languages():
        if entry["code"] == code:
            return entry
    return None


def load_strings(code: str) -> dict:
    entry = get_language_entry(code)
    fallback_notice = None
    if not entry:
        entry = get_language_entry("en")
        fallback_notice = f"Language '{code}' not found. Showing English."

    strings_file = STRINGS_DIR / entry["strings_file"]
    if not strings_file.exists():
        strings_file = STRINGS_DIR / "en.json"

    with open(strings_file, "r", encoding="utf-8") as f:
        strings = json.load(f)

    if entry["status"] != "voice_full" or entry.get("note"):
        fb_code = entry.get("fallback_code", "en")
        fb_entry = get_language_entry(fb_code)
        fb_name = fb_entry["english_name"] if fb_entry else "English"
        if entry.get("note"):
            fallback_notice = f"{entry['english_name']} ({entry['native_name']}): {entry['note']}. Showing {fb_name} text fallback."
        elif entry["strings_file"] != f"{code}.json":
            fallback_notice = f"{entry['english_name']} UI uses {fb_name} text fallback while community translations are added."

    return {
        "language": entry,
        "strings": strings,
        "fallback_notice": fallback_notice,
    }


def detect_language(text: str, recognition_hint: Optional[str] = None) -> dict:
    cleaned = (text or "").strip()
    if not cleaned:
        hint_code = (recognition_hint or "en").split("-")[0].lower()
        entry = get_language_entry(hint_code) or get_language_entry("en")
        return {
            "detected_code": entry["code"],
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": entry["script"],
            "is_mixed": False,
            "confidence": 0.0,
            "reason": "empty_input",
        }

    counts = {}
    for key, pattern, _ in SCRIPT_RANGES:
        matches = pattern.findall(cleaned)
        if matches:
            counts[key] = len(matches)

    latin_count = len(re.findall(r"[A-Za-z]", cleaned))
    hint_base = (recognition_hint or "").split("-")[0].lower()

    if counts:
        top_key = max(counts, key=counts.get)
        is_mixed = latin_count > 2
        if top_key == "devanagari":
            words = set(re.findall(r"[\u0900-\u097F]+", cleaned))
            if hint_base == "mr" or len(words & MARATHI_HINTS) > 0:
                code = "mr"
            elif hint_base in {"ne", "mai", "kok", "ks", "doi", "brx", "sa", "gon", "hoc", "bhb"}:
                code = hint_base
            else:
                code = "hi"
        elif top_key == "bn" and hint_base == "as":
            code = "as"
        else:
            code = top_key

        entry = get_language_entry(code) or get_language_entry("hi")
        return {
            "detected_code": entry["code"],
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": entry["script"],
            "is_mixed": is_mixed,
            "confidence": 0.92 if not is_mixed else 0.85,
            "reason": "unicode_script" + ("_mixed" if is_mixed else ""),
        }

    # Latin script — check for Tenglish / Tanglish / Kanglish / Romanized Marathi / Hinglish
    tokens = set(re.findall(r"[a-zA-Z]+", cleaned.lower()))
    if len(tokens & TENGLISH_HINTS) >= 1:
        entry = get_language_entry("te")
        return {
            "detected_code": "te",
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": "Latin (Romanized Telugu)",
            "is_mixed": True,
            "confidence": 0.78,
            "reason": "romanized_tenglish",
        }
    if len(tokens & TANGLISH_HINTS) >= 1:
        entry = get_language_entry("ta")
        return {
            "detected_code": "ta",
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": "Latin (Romanized Tamil)",
            "is_mixed": True,
            "confidence": 0.78,
            "reason": "romanized_tanglish",
        }
    if len(tokens & KANGLISH_HINTS) >= 1:
        entry = get_language_entry("kn")
        return {
            "detected_code": "kn",
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": "Latin (Romanized Kannada)",
            "is_mixed": True,
            "confidence": 0.78,
            "reason": "romanized_kanglish",
        }
    if len(tokens & MARATHI_ROMAN_HINTS) >= 2:
        entry = get_language_entry("mr")
        return {
            "detected_code": "mr",
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": "Latin (Romanized Marathi)",
            "is_mixed": True,
            "confidence": 0.78,
            "reason": "romanized_marathi",
        }
    if len(tokens & STRONG_HINGLISH_HINTS) >= 1 or len(tokens & HINGLISH_HINTS) >= 2:
        entry = get_language_entry("hi")
        return {
            "detected_code": "hi",
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": "Latin (Hinglish)",
            "is_mixed": True,
            "confidence": 0.80,
            "reason": "romanized_hinglish",
        }

    if hint_base and get_language_entry(hint_base) and hint_base != "en":
        entry = get_language_entry(hint_base)
        return {
            "detected_code": entry["code"],
            "detected_name": entry["english_name"],
            "native_name": entry["native_name"],
            "script": entry["script"],
            "is_mixed": True,
            "confidence": 0.72,
            "reason": "recognition_hint",
        }

    entry = get_language_entry("en")
    return {
        "detected_code": "en",
        "detected_name": "English",
        "native_name": "English",
        "script": "Latin",
        "is_mixed": False,
        "confidence": 0.90,
        "reason": "latin_default",
    }
