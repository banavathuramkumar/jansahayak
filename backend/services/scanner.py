import re
from backend.providers.vision import get_vision_provider

DOC_TEMPLATES = {
    "aadhaar": {
        "label": "Aadhaar Card",
        "extracted": {
            "holder_name": "Demo Citizen",
            "masked_id": "XXXX-XXXX-4821",
            "dob_year": "1968",
            "address_state": "Telangana",
        },
        "missing_fields": ["Bank NPCI DBT seeding status not shown on Aadhaar card"],
        "explanation": {
            "en": "SIMULATED DEMO: This Aadhaar card confirms identity and address. Only the last 4 digits (4821) are shown for safety.",
            "hi": "सिम्युलेटेड डेमो: यह आधार कार्ड पहचान और पते की पुष्टि करता है। सुरक्षा के लिए केवल अंतिम 4 अंक (4821) दिखाए गए हैं।",
            "te": "సిమ్యులేటెడ్ డెమో: ఈ ఆధార్ కార్డు గుర్తింపు మరియు చిరునామాను నిర్ధారిస్తుంది. భద్రత కోసం చివరి 4 అంకెలు (4821) మాత్రమే చూపబడ్డాయి.",
        },
    },
    "ration": {
        "label": "Ration / Food Security Card",
        "extracted": {
            "holder_name": "Demo Family Head",
            "masked_id": "RC-XXXX-7319",
            "card_type": "Priority Household (PHH)",
            "members_count": "4",
        },
        "missing_fields": ["One member e-KYC pending at Fair Price Shop"],
        "explanation": {
            "en": "SIMULATED DEMO: This Ration Card qualifies your household for NFSA subsidized grains and helps verify BPL/PHH eligibility for PM-JAY.",
            "hi": "सिम्युलेटेड डेमो: यह राशन कार्ड आपके परिवार को सस्ते अनाज और आयुष्मान भारत पात्रता के लिए मदद करता है।",
            "te": "సిమ్యులేటెడ్ డెమో: ఈ రేషన్ కార్డు NFSA రేషన్ మరియు ఆయుష్మాన్ భారత్ అర్హతకు ఉపయోగపడుతుంది.",
        },
    },
    "income": {
        "label": "Income Certificate",
        "extracted": {
            "holder_name": "Demo Applicant",
            "masked_id": "INC-XXXX-2094",
            "annual_income": "₹95,000",
            "issuing_office": "Tehsildar / MRO (Demo)",
        },
        "missing_fields": ["Verify certificate validity date (usually valid 1 year)"],
        "explanation": {
            "en": "SIMULATED DEMO: Your annual income (₹95,000) is within limits for scholarships, pensions, and housing schemes.",
            "hi": "सिम्युलेटेड डेमो: आपकी वार्षिक आय (₹95,000) छात्रवृत्ति, पेंशन और आवास योजनाओं की सीमा के भीतर है।",
            "te": "సిమ్యులేటెడ్ డెమో: మీ వార్షిక ఆదాయం (₹95,000) స్కాలర్‌షిప్, పెన్షన్ మరియు ఇళ్ల పథకాల పరిమితిలో ఉంది.",
        },
    },
}


def mask_sensitive_numbers(text: str) -> str:
    # Mask any 8-16 digit sequence to last 4 digits only
    return re.sub(r"\b\d{4,12}(\d{4})\b", r"XXXX-XXXX-\1", text or "")


def analyze_document_demo(filename: str, doc_type: str, language: str = "en", consent_given: bool = False) -> dict:
    if not consent_given:
        return {"error": "Explicit citizen consent is required before processing any document."}

    vision = get_vision_provider()
    meta = vision.inspect_document(filename, doc_type)
    tpl = DOC_TEMPLATES.get(doc_type, DOC_TEMPLATES["aadhaar"])
    lang_code = language if language in tpl["explanation"] else "en"

    return {
        "demo_label": "SIMULATED DEMO",
        "provider": meta["provider"],
        "notice": meta["notice"],
        "filename": filename,
        "document_type": tpl["label"],
        "extracted_fields": tpl["extracted"],
        "missing_fields": tpl["missing_fields"],
        "explanation": tpl["explanation"][lang_code],
        "privacy_guarantee": "Identifiers masked to last 4 digits only. No file is uploaded to external servers in demo mode.",
    }
