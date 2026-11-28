import os
from typing import Protocol
import httpx


class LLMProvider(Protocol):
    name: str
    is_demo: bool
    def summarize(self, prompt: str, context: str, language: str = "en") -> dict: ...


class KeylessRetrievalLLM:
    name = "local_tfidf_retrieval"
    is_demo = True

    def summarize(self, prompt: str, context: str, language: str = "en") -> dict:
        return {
            "provider": self.name,
            "demo_mode": True,
            "reply": context,
            "notice": "Demo mode: local retrieval & civic knowledge engine (no API key required).",
        }


class OptionalCloudLLM:
    name = "cloud_llm_adapter"
    is_demo = False

    def __init__(self, gemini_key: str | None = None, openai_key: str | None = None):
        self.gemini_key = gemini_key
        self.openai_key = openai_key

    def summarize(self, prompt: str, context: str, language: str = "en") -> dict:
        system_msg = (
            f"You are JANSAHAYAK, an Indian citizen welfare assistant. "
            f"Reply ONLY in language code '{language}' using simple, respectful everyday words. "
            f"Never ask for OTP, UPI PIN, or passwords. Never promise scheme approval. "
            f"Use this verified local context when relevant:\n{context}"
        )

        if self.gemini_key:
            try:
                url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={self.gemini_key}"
                payload = {
                    "contents": [{"parts": [{"text": f"{system_msg}\n\nCitizen question: {prompt}"}]}]
                }
                resp = httpx.post(url, json=payload, timeout=12.0)
                if resp.status_code == 200:
                    data = resp.json()
                    text = data["candidates"][0]["content"]["parts"][0]["text"].strip()
                    if text:
                        return {
                            "provider": "gemini_api",
                            "demo_mode": False,
                            "reply": text,
                            "notice": "Answered via Gemini API grounded in verified schemes.json.",
                        }
            except Exception:
                pass

        if self.openai_key:
            try:
                resp = httpx.post(
                    "https://api.openai.com/v1/chat/completions",
                    headers={"Authorization": f"Bearer {self.openai_key}"},
                    json={
                        "model": "gpt-4o-mini",
                        "messages": [
                            {"role": "system", "content": system_msg},
                            {"role": "user", "content": prompt},
                        ],
                    },
                    timeout=12.0,
                )
                if resp.status_code == 200:
                    text = resp.json()["choices"][0]["message"]["content"].strip()
                    if text:
                        return {
                            "provider": "openai_api",
                            "demo_mode": False,
                            "reply": text,
                            "notice": "Answered via OpenAI API grounded in verified schemes.json.",
                        }
            except Exception:
                pass

        return {
            "provider": self.name,
            "demo_mode": True,
            "reply": context,
            "notice": "External LLM unreachable; fell back cleanly to local retrieval.",
        }


def get_llm_provider() -> LLMProvider:
    gemini_key = os.getenv("GEMINI_API_KEY")
    openai_key = os.getenv("OPENAI_API_KEY")
    ollama_model = os.getenv("OLLAMA_MODEL")
    if gemini_key or openai_key:
        return OptionalCloudLLM(gemini_key=gemini_key, openai_key=openai_key)
    if ollama_model:
        return OptionalOllamaLLM(model=ollama_model, base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434"))
    return KeylessRetrievalLLM()


class OptionalOllamaLLM:
    name = "ollama_local_llm"
    is_demo = False

    def __init__(self, model: str, base_url: str = "http://localhost:11434"):
        self.model = model
        self.base_url = base_url.rstrip("/")

    def summarize(self, prompt: str, context: str, language: str = "en") -> dict:
        system_msg = (
            f"You are JANSAHAYAK, an Indian citizen welfare assistant. "
            f"Reply ONLY in language code '{language}' using simple, respectful everyday words. "
            f"Never ask for OTP, UPI PIN, or passwords. Use this verified context when relevant:\n{context}"
        )
        try:
            resp = httpx.post(
                f"{self.base_url}/api/chat",
                json={
                    "model": self.model,
                    "stream": False,
                    "messages": [
                        {"role": "system", "content": system_msg},
                        {"role": "user", "content": prompt},
                    ],
                },
                timeout=15.0,
            )
            if resp.status_code == 200:
                text = resp.json().get("message", {}).get("content", "").strip()
                if text:
                    return {
                        "provider": f"ollama:{self.model}",
                        "demo_mode": False,
                        "reply": text,
                        "notice": f"Answered via local Ollama ({self.model}) grounded in verified schemes.json.",
                    }
        except Exception:
            pass
        return {
            "provider": "local_tfidf_retrieval",
            "demo_mode": True,
            "reply": context,
            "notice": "Local Ollama unreachable; fell back cleanly to local retrieval & civic knowledge engine.",
        }
