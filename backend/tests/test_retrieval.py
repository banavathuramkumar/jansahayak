import asyncio
import httpx
from backend.main import app
from backend.services.retrieval import retrieve_schemes


def _request(method: str, path: str, **kwargs):
    async def _run():
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:
            return await client.request(method, path, **kwargs)
    return asyncio.run(_run())


def test_health_endpoint():
    r = _request("GET", "/health")
    assert r.status_code == 200
    assert r.json() == {"ok": True}


def test_retrieve_farmer_scheme():
    res = retrieve_schemes("PM Kisan farmer income support")
    assert res["needs_repeat"] is False
    assert len(res["matches"]) >= 1
    assert res["matches"][0]["id"] == "pm-kisan"


def test_retrieve_documents_intent():
    res = retrieve_schemes("What documents are required for ration card?")
    assert res["intent"] == "documents"
    assert "required documents" in res["reply"].lower()


def test_retrieve_empty_input():
    res = retrieve_schemes("")
    assert res["needs_repeat"] is True


def test_retrieve_no_match_honest_fallback():
    res = retrieve_schemes("quantum computing cryptocurrency")
    assert res["matches"] == []
    assert "common service centre" in res["reply"].lower()


def test_scanner_requires_consent():
    r = _request("POST", "/api/scanner/analyze", data={"consent_given": "false", "doc_type": "aadhaar"})
    assert r.status_code == 400


def test_scanner_masks_id_with_consent():
    r = _request("POST", "/api/scanner/analyze", data={"consent_given": "true", "doc_type": "aadhaar", "language": "en"})
    assert r.status_code == 200
    body = r.json()
    assert body["demo_label"] == "SIMULATED DEMO"
    assert body["extracted_fields"]["masked_id"].startswith("XXXX-XXXX-")


def test_whatsapp_verification_handshake():
    r = _request(
        "GET",
        "/api/whatsapp/webhook",
        params={"hub.mode": "subscribe", "hub.verify_token": "jansahayak_demo_verify", "hub.challenge": "12345"},
    )
    assert r.status_code == 200
    assert r.text == "12345"


def test_assistant_replies_in_telugu():
    r = _request("POST", "/api/assistant/query", json={"text": "నాకు రైతు భరోసా అర్హత చెప్పండి", "language": "en"})
    assert r.status_code == 200
    body = r.json()
    assert body["response_language"] == "te"
    assert any("\u0C00" <= ch <= "\u0C7F" for ch in body["reply"])


def test_assistant_replies_in_hindi_for_hinglish():
    r = _request("POST", "/api/assistant/query", json={"text": "mujhe kisan yojana chahiye", "language": "en"})
    assert r.status_code == 200
    body = r.json()
    assert body["response_language"] == "hi"
    assert any("\u0900" <= ch <= "\u097F" for ch in body["reply"])


def test_assistant_replies_in_tamil():
    r = _request("POST", "/api/assistant/query", json={"text": "எனக்கு முதியோர் ஓய்வூதியத் திட்டம் வேண்டும்", "language": "en"})
    assert r.status_code == 200
    body = r.json()
    assert body["response_language"] == "ta"
    assert any("\u0B80" <= ch <= "\u0BFF" for ch in body["reply"])


def test_assistant_answers_civic_question_in_telugu():
    r = _request("POST", "/api/assistant/query", json={"text": "సైబర్ మోసం జరిగితే ఏం చేయాలి?", "language": "en"})
    assert r.status_code == 200
    body = r.json()
    assert body["response_language"] == "te"
    assert "1930" in body["reply"]
    assert any("\u0C00" <= ch <= "\u0C7F" for ch in body["reply"])


def test_assistant_answers_general_question_in_user_language():
    r = _request("POST", "/api/assistant/query", json={"text": "ఆకాశం నీలంగా ఎందుకు ఉంటుంది?", "language": "en"})
    assert r.status_code == 200
    body = r.json()
    assert body["response_language"] == "te"
    assert any("\u0C00" <= ch <= "\u0C7F" for ch in body["reply"])


def test_all_schemes_localized_in_telugu_and_hindi():
    res_te = retrieve_schemes("pm-awas-gramin", language="te")
    assert any("\u0C00" <= ch <= "\u0C7F" for ch in res_te["reply"])
    res_hi = retrieve_schemes("pm-ujjwala-lpg", language="hi")
    assert any("\u0900" <= ch <= "\u097F" for ch in res_hi["reply"])
