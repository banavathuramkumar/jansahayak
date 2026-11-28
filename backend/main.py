import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, Optional
from fastapi import FastAPI, File, Form, HTTPException, Query, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, PlainTextResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from backend.db import (
    ApplicationRecord,
    CitizenProfile,
    NotificationItem,
    SavedScheme,
    SessionLocal,
    init_db,
)
from backend.providers import get_llm_provider, get_stt_provider, get_tts_provider
from backend.services.eligibility import evaluate_all_schemes, load_schemes
from backend.services.language_detect import detect_language, load_languages, load_strings
from backend.services.retrieval import retrieve_schemes
from backend.services.scanner import analyze_document_demo

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="JANSAHAYAK API",
    description="Voice-first multilingual welfare scheme assistant (Independent assistive project)",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class DetectRequest(BaseModel):
    text: str = ""
    recognition_hint: Optional[str] = None


class AssistantQueryRequest(BaseModel):
    text: str = ""
    language: str = "en"
    recognition_hint: Optional[str] = None
    confidence: Optional[float] = 1.0


class EligibilityRequest(BaseModel):
    age: Optional[int] = None
    income: Optional[int] = None
    occupation: Optional[str] = None
    state: Optional[str] = None
    has_land: Optional[bool] = None
    gender: Optional[str] = None
    disability_pct: Optional[int] = None
    has_bpl_or_ration: Optional[bool] = None


class SaveSchemeRequest(BaseModel):
    scheme_id: str


class ProfileUpdateRequest(BaseModel):
    preferred_language: Optional[str] = None
    text_size: Optional[str] = None
    reduce_motion: Optional[bool] = None
    assisted_mode: Optional[bool] = None
    speech_rate: Optional[str] = None
    state: Optional[str] = None


@app.get("/health")
def health():
    return {"ok": True}


@app.get("/api/status")
def api_status():
    return {
        "ok": True,
        "demo_mode": not bool(os.getenv("OPENAI_API_KEY") or os.getenv("GEMINI_API_KEY") or os.getenv("BHASHINI_API_KEY")),
        "disclaimer": "Independent assistive project. Not affiliated with any government body.",
    }


@app.get("/api/languages")
def get_languages():
    return {"languages": load_languages()}


@app.get("/api/languages/{code}/strings")
def get_language_strings(code: str):
    return load_strings(code)


@app.post("/api/languages/detect")
def api_detect_language(payload: DetectRequest):
    return detect_language(payload.text, payload.recognition_hint)


@app.post("/api/assistant/query")
def assistant_query(payload: AssistantQueryRequest):
    if payload.confidence is not None and payload.confidence < 0.35:
        detection = detect_language("", payload.recognition_hint or payload.language)
        resp_lang = payload.language or detection["detected_code"]
        clarify = retrieve_schemes("", language=resp_lang)
        return {
            "needs_repeat": True,
            "reply": clarify["reply"],
            "response_language": resp_lang,
            "intent": "clarify",
            "matches": [],
            "detection": detection,
        }

    detection = detect_language(payload.text, payload.recognition_hint or payload.language)
    # Reply in the user's detected language (including regional scripts and Hinglish/Tenglish/Tanglish),
    # or fall back to the user's selected language.
    if detection["detected_code"] != "en" or detection["reason"] == "latin_default":
        response_lang = detection["detected_code"]
    else:
        response_lang = payload.language or "en"

    retrieval = retrieve_schemes(payload.text, language=response_lang)
    llm = get_llm_provider()
    stt = get_stt_provider()
    tts = get_tts_provider()
    llm_res = llm.summarize(payload.text, retrieval["reply"], language=response_lang)

    return {
        "needs_repeat": retrieval["needs_repeat"],
        "reply": llm_res["reply"],
        "response_language": response_lang,
        "notice": llm_res["notice"],
        "demo_mode": llm_res["demo_mode"],
        "intent": retrieval["intent"],
        "matches": retrieval["matches"],
        "detection": detection,
        "providers": {
            "stt": stt.transcribe_meta(response_lang),
            "tts": tts.synthesize_meta(llm_res["reply"], response_lang),
            "llm": llm.name,
        },
    }


@app.get("/api/schemes")
def list_schemes(q: Optional[str] = None, category: Optional[str] = None):
    schemes = load_schemes()
    if category and category != "all":
        schemes = [s for s in schemes if s["category"] == category]
    if q:
        ql = q.strip().lower()
        schemes = [
            s for s in schemes
            if ql in s["summary"].lower()
            or ql in s["category"].lower()
            or any(ql in name.lower() for name in s["names"].values())
        ]
    return {"schemes": schemes}


@app.post("/api/eligibility/check")
def check_eligibility(payload: EligibilityRequest):
    profile = payload.model_dump()
    results = evaluate_all_schemes(profile)
    return {
        "profile": profile,
        "results": results,
        "disclaimer": "Preliminary check only. Never a guarantee of approval. Verify on the official website.",
    }


@app.post("/api/scanner/analyze")
async def scanner_analyze(
    consent_given: bool = Form(False),
    doc_type: str = Form("aadhaar"),
    language: str = Form("en"),
    file: Optional[UploadFile] = File(None),
):
    if not consent_given:
        raise HTTPException(status_code=400, detail="Explicit citizen consent is required before scanning.")
    filename = file.filename if file else f"sample_{doc_type}.jpg"
    return analyze_document_demo(filename=filename, doc_type=doc_type, language=language, consent_given=True)


@app.get("/api/applications")
def list_applications():
    db = SessionLocal()
    try:
        rows = db.query(ApplicationRecord).all()
        return {
            "demo_label": "SIMULATED, not connected to any official portal",
            "applications": [
                {
                    "tracking_id": r.tracking_id,
                    "scheme_id": r.scheme_id,
                    "scheme_name": r.scheme_name,
                    "applicant_name": r.applicant_name,
                    "state": r.state,
                    "status": r.status,
                    "plain_explanation": r.plain_explanation,
                    "rejection_reason": r.rejection_reason,
                    "next_step": r.next_step,
                    "submitted_at": r.submitted_at,
                    "is_simulated": r.is_simulated,
                }
                for r in rows
            ],
        }
    finally:
        db.close()


@app.get("/api/whatsapp/webhook")
def whatsapp_verify(
    hub_mode: Optional[str] = Query(None, alias="hub.mode"),
    hub_verify_token: Optional[str] = Query(None, alias="hub.verify_token"),
    hub_challenge: Optional[str] = Query(None, alias="hub.challenge"),
):
    expected = os.getenv("WHATSAPP_VERIFY_TOKEN", "jansahayak_demo_verify")
    if hub_mode == "subscribe" and hub_verify_token == expected and hub_challenge is not None:
        return PlainTextResponse(content=hub_challenge, status_code=200)
    raise HTTPException(status_code=403, detail="Verification token mismatch")


@app.post("/api/whatsapp/webhook")
async def whatsapp_receive(request: Request):
    body: dict[str, Any] = await request.json()
    sending_enabled = bool(os.getenv("WHATSAPP_ACCESS_TOKEN") and os.getenv("WHATSAPP_PHONE_NUMBER_ID"))

    # Parse either Meta Cloud API payload or local simulator payload
    msg_type = "text"
    text_body = body.get("text", "")
    sender = body.get("from", "919999999999")

    if "entry" in body:
        try:
            msg = body["entry"][0]["changes"][0]["value"]["messages"][0]
            sender = msg.get("from", sender)
            msg_type = msg.get("type", "text")
            if msg_type == "text":
                text_body = msg.get("text", {}).get("body", "")
            elif msg_type == "audio":
                text_body = msg.get("audio", {}).get("transcript", "farmer scheme help")
            elif msg_type == "image":
                text_body = "document scan"
        except (KeyError, IndexError, TypeError):
            pass
    elif body.get("type") in {"audio", "image"}:
        msg_type = body["type"]

    if msg_type == "image":
        reply_text = "SIMULATED DEMO: Image received. For privacy, upload documents via the consent-first Scanner page where IDs are masked to the last 4 digits."
    elif msg_type == "audio":
        retrieval = retrieve_schemes(text_body or "kisan")
        reply_text = f"[Voice Note Parsed] {retrieval['reply']}"
    else:
        retrieval = retrieve_schemes(text_body)
        reply_text = retrieval["reply"]

    return {
        "demo_mode": not sending_enabled,
        "sending_enabled": sending_enabled,
        "sender": sender,
        "message_type": msg_type,
        "reply": reply_text,
        "note": "SIMULATED DEMO: Real WhatsApp sending activates only when WHATSAPP_ACCESS_TOKEN and WHATSAPP_PHONE_NUMBER_ID are set." if not sending_enabled else "WhatsApp Cloud API configured.",
    }


@app.get("/api/dashboard")
def get_dashboard():
    db = SessionLocal()
    try:
        profile = db.query(CitizenProfile).first()
        saved = [r.scheme_id for r in db.query(SavedScheme).all()]
        notifs = db.query(NotificationItem).all()
        apps = db.query(ApplicationRecord).all()
        schemes = load_schemes()
        saved_details = [s for s in schemes if s["id"] in saved]
        recommended = schemes[:4]
        return {
            "profile": {
                "preferred_language": profile.preferred_language if profile else "en",
                "text_size": profile.text_size if profile else "normal",
                "reduce_motion": profile.reduce_motion if profile else False,
                "assisted_mode": profile.assisted_mode if profile else False,
                "speech_rate": profile.speech_rate if profile else "1.0",
                "state": profile.state if profile else "Telangana",
            },
            "saved_schemes": saved_details,
            "recommended_schemes": recommended,
            "notifications": [
                {"id": n.id, "title": n.title, "message": n.message, "read": n.read, "created_at": n.created_at}
                for n in notifs
            ],
            "applications_count": len(apps),
        }
    finally:
        db.close()


@app.post("/api/dashboard/save-scheme")
def save_scheme(payload: SaveSchemeRequest):
    db = SessionLocal()
    try:
        exists = db.query(SavedScheme).filter(SavedScheme.scheme_id == payload.scheme_id).first()
        if not exists:
            db.add(SavedScheme(scheme_id=payload.scheme_id))
            db.commit()
        return {"ok": True, "scheme_id": payload.scheme_id}
    finally:
        db.close()


@app.delete("/api/dashboard/save-scheme/{scheme_id}")
def unsave_scheme(scheme_id: str):
    db = SessionLocal()
    try:
        db.query(SavedScheme).filter(SavedScheme.scheme_id == scheme_id).delete()
        db.commit()
        return {"ok": True}
    finally:
        db.close()


@app.put("/api/dashboard/profile")
def update_profile(payload: ProfileUpdateRequest):
    db = SessionLocal()
    try:
        profile = db.query(CitizenProfile).first()
        if not profile:
            profile = CitizenProfile()
            db.add(profile)
        for field, val in payload.model_dump(exclude_none=True).items():
            setattr(profile, field, val)
        db.commit()
        return {"ok": True}
    finally:
        db.close()


@app.delete("/api/dashboard/data")
def delete_citizen_data():
    db = SessionLocal()
    try:
        db.query(SavedScheme).delete()
        profile = db.query(CitizenProfile).first()
        if profile:
            profile.preferred_language = "en"
            profile.text_size = "normal"
            profile.assisted_mode = False
        db.commit()
        return {"ok": True, "message": "Saved schemes and local citizen preferences cleared."}
    finally:
        db.close()


if FRONTEND_DIST.exists():
    assets_dir = FRONTEND_DIST / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        if full_path.startswith("api/") or full_path == "health":
            return JSONResponse({"detail": "Not found"}, status_code=404)
        candidate = FRONTEND_DIST / full_path
        if full_path and candidate.is_file():
            return FileResponse(str(candidate))
        return FileResponse(str(FRONTEND_DIST / "index.html"))
