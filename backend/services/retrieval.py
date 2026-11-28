import math
import re
from collections import Counter
from backend.services.eligibility import load_schemes
from backend.services.knowledge import build_general_fallback, match_civic_topic
from backend.services.retrieval_i18n import get_localized_reply

INTENT_KEYWORDS = {
    "eligibility": {"eligible", "eligibility", "qualify", "criteria", "who can apply", "पात्रता", "అర్హత", "தகுதி", "ಅರ್ಹತೆ"},
    "documents": {"document", "documents", "aadhaar", "paper", "papers", "certificate", "कागदपत्रे", "दस्तावेज़", "డాక్యుమెంట్లు", "పత్రాలు", "ஆவணங்கள்", "ದಾಖಲೆಗಳು"},
    "how_to_apply": {"apply", "how to", "form", "register", "आवेदन", "దరఖాస్తు", "விண்ணப்பிக்க", "ಅರ್ಜಿ"},
    "status": {"status", "track", "application", "pending", "rejected", "स्थिति", "స్థితి", "நிலை"},
    "human_help": {"csc", "helpline", "agent", "officer", "human", "call", "सहायता", "సహాయం", "உதவி"},
    "explain_field": {"ifsc", "seeding", "dbt", "e-kyc", "ekyc", "pattadar", "meaning", "explain", "अर्थ"},
}

SYNONYM_MAP = {
    "kisan": "farmer",
    "rythu": "farmer",
    "raithu": "farmer",
    "kheti": "farmer",
    "krishi": "farmer",
    "किसान": "farmer",
    "शेतकरी": "farmer",
    "రైతు": "farmer",
    "వివసాయం": "farmer",
    "விவசாயி": "farmer",
    "ರೈತ": "farmer",
    "കർഷക": "farmer",
    "কৃষক": "farmer",
    "old": "pension",
    "senior": "pension",
    "vriddha": "pension",
    "पेंशन": "pension",
    "निवृत्तीवेतन": "pension",
    "పెన్షన్": "pension",
    "వృద్ధాప్య": "pension",
    "ஓய்வூதியம்": "pension",
    "ಪಿಂಚಣಿ": "pension",
    "ವೇತನ": "pension",
    "പെൻഷൻ": "pension",
    "ভাতা": "pension",
    "widow": "widow",
    "विधवा": "widow",
    "వితంతు": "widow",
    "hospital": "health",
    "ayushman": "health",
    "medical": "health",
    "आयुष्मान": "health",
    "ఆరోగ్య": "health",
    "ఆయుష్మాన్": "health",
    "house": "housing",
    "awas": "housing",
    "ghar": "housing",
    "आवास": "housing",
    "ఇల్లు": "housing",
    "student": "scholarship",
    "study": "scholarship",
    "college": "scholarship",
    "छात्रवृत्ति": "scholarship",
    "స్కాలర్": "scholarship",
    "ration": "ration",
    "rice": "ration",
    "food": "ration",
    "राशन": "ration",
    "రేషన్": "ration",
    "ரேஷன்": "ration",
    "job": "employment",
    "work": "employment",
    "nrega": "mgnrega",
    "mgnrega": "mgnrega",
    "मनरेगा": "mgnrega",
    "ఉపాధి": "employment",
    "disability": "disability",
    "handicapped": "disability",
    "divyang": "disability",
    "दिव्यांग": "disability",
    "దివ్యాంగుల": "disability",
    "gas": "ujjwala",
    "lpg": "ujjwala",
    "उज्ज्वला": "ujjwala",
    "ఉజ్వల": "ujjwala",
    "pregnant": "matru",
    "maternity": "matru",
}


def _tokenize(text: str) -> list[str]:
    raw = re.findall(r"[\w\u0900-\u0DFF]+", (text or "").lower())
    out = []
    for tok in raw:
        out.append(tok)
        if tok in SYNONYM_MAP:
            out.append(SYNONYM_MAP[tok])
    return out


def detect_intent(query: str) -> str:
    tokens = set(_tokenize(query))
    for intent, words in INTENT_KEYWORDS.items():
        if tokens & words:
            return intent
    return "find_schemes"


def retrieve_schemes(query: str, top_k: int = 3, language: str = "en") -> dict:
    q = (query or "").strip()
    if not q:
        return {
            "intent": "clarify",
            "matches": [],
            "reply": get_localized_reply("clarify", language),
            "needs_repeat": True,
        }

    intent = detect_intent(q)
    if intent == "human_help":
        return {
            "intent": "human_help",
            "matches": [],
            "reply": get_localized_reply("human_help", language),
            "needs_repeat": False,
        }

    schemes = load_schemes()
    docs_tokens = []
    df = Counter()
    for s in schemes:
        blob = " ".join([
            s["id"],
            s["category"],
            s["summary"],
            s["benefits"],
            " ".join(s["names"].values()),
            " ".join(s["required_documents"]),
        ])
        toks = _tokenize(blob)
        docs_tokens.append(toks)
        for t in set(toks):
            df[t] += 1

    q_toks = _tokenize(q)
    n_docs = len(schemes)
    scored = []
    for idx, s in enumerate(schemes):
        tf = Counter(docs_tokens[idx])
        id_and_en = set(_tokenize(f"{s['id']} {s['names'].get('en', '')}"))
        score = 0.0
        for qt in set(q_toks):
            if tf[qt] > 0:
                idf = math.log((n_docs + 1) / (df[qt] + 1)) + 1.0
                score += min(tf[qt], 3) * idf
                if qt in id_and_en:
                    score += 2.0 * idf
        if score > 0:
            scored.append((score, s))

    scored.sort(key=lambda x: x[0], reverse=True)
    matches = [item[1] for item in scored[:top_k]]

    if not matches:
        civic_reply = match_civic_topic(set(q_toks), q, language)
        if civic_reply:
            return {
                "intent": "civic_guidance",
                "matches": [],
                "reply": civic_reply,
                "needs_repeat": False,
            }
        return {
            "intent": "general_guidance",
            "matches": [],
            "reply": build_general_fallback(q, language),
            "needs_repeat": False,
        }

    # Check if user asked a general civic question (e.g., Aadhaar DBT seeding / greeting / cyber fraud / PAN)
    # when no specific scheme ID was named
    civic_reply = match_civic_topic(set(q_toks), q, language)
    if civic_reply and scored[0][0] < 3.5:
        return {
            "intent": "civic_guidance",
            "matches": matches[:2],
            "reply": civic_reply,
            "needs_repeat": False,
        }

    top = matches[0]
    reply = get_localized_reply(intent, language, top)

    return {
        "intent": intent,
        "matches": matches,
        "reply": reply,
        "needs_repeat": False,
    }
