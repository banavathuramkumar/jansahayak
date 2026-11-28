import os
from pathlib import Path
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, Boolean
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime, timezone

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

DEFAULT_DB_URL = f"sqlite:///{(DATA_DIR / 'jansahayak.db').as_posix()}"
DATABASE_URL = os.getenv("DATABASE_URL") or DEFAULT_DB_URL

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=connect_args, future=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine, future=True)
Base = declarative_base()


class SavedScheme(Base):
    __tablename__ = "saved_schemes"
    id = Column(Integer, primary_key=True, index=True)
    scheme_id = Column(String(120), unique=True, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class ApplicationRecord(Base):
    __tablename__ = "applications"
    id = Column(Integer, primary_key=True, index=True)
    tracking_id = Column(String(64), unique=True, nullable=False)
    scheme_id = Column(String(120), nullable=False)
    scheme_name = Column(String(255), nullable=False)
    applicant_name = Column(String(255), nullable=False)
    state = Column(String(100), nullable=False)
    status = Column(String(64), nullable=False)
    plain_explanation = Column(Text, nullable=False)
    rejection_reason = Column(Text, nullable=True)
    next_step = Column(Text, nullable=False)
    submitted_at = Column(String(32), nullable=False)
    is_simulated = Column(Boolean, default=True, nullable=False)


class CitizenProfile(Base):
    __tablename__ = "citizen_profiles"
    id = Column(Integer, primary_key=True, index=True)
    preferred_language = Column(String(16), default="en", nullable=False)
    text_size = Column(String(16), default="normal", nullable=False)
    reduce_motion = Column(Boolean, default=False, nullable=False)
    assisted_mode = Column(Boolean, default=False, nullable=False)
    speech_rate = Column(String(16), default="1.0", nullable=False)
    state = Column(String(100), default="Telangana", nullable=False)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class NotificationItem(Base):
    __tablename__ = "notifications"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    read = Column(Boolean, default=False, nullable=False)
    created_at = Column(String(32), nullable=False)


def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(CitizenProfile).count() == 0:
            db.add(CitizenProfile(preferred_language="en", state="Telangana"))
        if db.query(ApplicationRecord).count() == 0:
            db.add_all([
                ApplicationRecord(
                    tracking_id="SIM-PMK-2026-8412",
                    scheme_id="pm-kisan",
                    scheme_name="PM-KISAN Samman Nidhi",
                    applicant_name="Ramesh Kumar (Demo)",
                    state="Telangana",
                    status="Action Needed",
                    plain_explanation="SIMULATED DEMO: Your bank account is not yet linked to your Aadhaar for direct benefit transfer (DBT).",
                    rejection_reason="Aadhaar seeding pending at local bank branch (NPCI mapper inactive).",
                    next_step="Visit your nearest bank branch or Common Service Centre (CSC) with Aadhaar card and passbook to enable DBT.",
                    submitted_at="2026-10-18",
                    is_simulated=True,
                ),
                ApplicationRecord(
                    tracking_id="SIM-OAP-2026-3109",
                    scheme_id="igndps-old-age-pension",
                    scheme_name="Indira Gandhi National Old Age Pension (IGNOAPS)",
                    applicant_name="Lakshmi Devi (Demo)",
                    state="Uttar Pradesh",
                    status="Under Verification",
                    plain_explanation="SIMULATED DEMO: Your Gram Panchayat / Municipal verification is currently in progress.",
                    rejection_reason=None,
                    next_step="No action needed right now. Verification typically takes 15-30 days in this simulated timeline.",
                    submitted_at="2026-11-02",
                    is_simulated=True,
                ),
                ApplicationRecord(
                    tracking_id="SIM-PMJ-2026-5590",
                    scheme_id="pm-jay-ayushman",
                    scheme_name="Ayushman Bharat PM-JAY",
                    applicant_name="Suresh Babu (Demo)",
                    state="Tamil Nadu",
                    status="Approved (Simulated)",
                    plain_explanation="SIMULATED DEMO: Your family is verified for cashless hospital cover up to Rs 5,00,000 per year.",
                    rejection_reason=None,
                    next_step="Download your Ayushman Card at a CSC or empaneled hospital.",
                    submitted_at="2026-09-25",
                    is_simulated=True,
                ),
            ])
        if db.query(NotificationItem).count() == 0:
            db.add_all([
                NotificationItem(
                    title="SIMULATED: Bank Aadhaar Seeding Reminder",
                    message="Demo alert: PM-KISAN installment requires DBT-enabled bank account.",
                    read=False,
                    created_at="2026-11-20",
                ),
                NotificationItem(
                    title="Welcome to JANSAHAYAK (Demo Mode)",
                    message="All data on this device is local and simulated. Never share OTPs or UPI PINs.",
                    read=False,
                    created_at="2026-11-28",
                ),
            ])
        db.commit()
    finally:
        db.close()
