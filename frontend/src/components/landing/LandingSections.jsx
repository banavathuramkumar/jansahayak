import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IconMic,
  IconCompass,
  IconCheck,
  IconDocument,
  IconClipboard,
  IconShield,
  IconMessage,
  IconArrowRight,
} from '../ui/Icons';

const HOW_STEPS = [
  {
    id: 'speak',
    title: '1. Speak',
    desc: 'Ask in your mother tongue — Telugu, Hindi, Tamil, Marathi, or type if you prefer.',
    demoLabel: 'Waveform -> Voice transcript',
  },
  {
    id: 'understand',
    title: '2. Understand',
    desc: 'JANSAHAYAK detects your script and explains rules in simple everyday words.',
    demoLabel: 'Script morphing & plain language',
  },
  {
    id: 'eligibility',
    title: '3. Check eligibility',
    desc: 'Answer one short question at a time. Get clear reasons why you may qualify.',
    demoLabel: 'Step-by-step checklist',
  },
  {
    id: 'apply',
    title: '4. Apply',
    desc: 'Check required documents, review a form draft, and take a printable summary to a CSC or official portal.',
    demoLabel: 'Document -> Form draft',
  },
];

export function HowItWorksSection({ reduceMotion }) {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(25);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.6);
      const scrolled = Math.min(total, Math.max(0, -rect.top + window.innerHeight * 0.25));
      const ratio = scrolled / total;
      setProgress(Math.round(15 + ratio * 85));
      setActiveStep(Math.min(3, Math.floor(ratio * 4)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} className="landing-section" id="how-it-works" aria-labelledby="how-heading">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span className="badge badge-green">4 Simple Steps</span>
          <h2 id="how-heading" className="h2-fluid" style={{ marginTop: 12 }}>How it works</h2>
          <div style={{ maxWidth: 420, margin: '16px auto 0', height: 6, background: 'var(--color-neutral-200)', borderRadius: 999, overflow: 'hidden' }}>
            <div
              style={{
                width: `${reduceMotion ? 100 : progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #FF9933, #138808)',
                transition: 'width 0.2s ease-out',
              }}
            />
          </div>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {HOW_STEPS.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  setProgress((idx + 1) * 25);
                }}
                className="card-surface"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: activeStep === idx ? 'var(--color-green)' : 'var(--color-neutral-200)',
                  background: activeStep === idx ? '#F0FDF4' : '#FFFFFF',
                  transform: !reduceMotion && activeStep === idx ? 'translateX(6px)' : 'none',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '1.08rem', color: 'var(--color-navy)' }}>{step.title}</div>
                <p style={{ margin: '6px 0 0', color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>{step.desc}</p>
              </button>
            ))}
          </div>

          <div className="glass-dark" style={{ padding: 32, minHeight: 280, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span className="badge badge-saffron" style={{ alignSelf: 'flex-start', marginBottom: 16 }}>
              {HOW_STEPS[activeStep].demoLabel}
            </span>
            {activeStep === 0 && (
              <div>
                <div className="wave-bars" aria-hidden="true">
                  {[22, 42, 64, 38, 56, 70, 34, 48, 28].map((h, i) => (
                    <span key={i} className={reduceMotion ? '' : 'wave-bar-anim'} style={{ height: h }} />
                  ))}
                </div>
                <p style={{ fontSize: '1.15rem', marginTop: 18 }}>"నాకు రైతు భరోసా పథకం గురించి చెప్పండి"</p>
              </div>
            )}
            {activeStep === 1 && (
              <div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#FF9933' }}>
                  Detected: Telugu (తెలుగు) → Simple Summary
                </div>
                <p style={{ marginTop: 12 }}>
                  PM-KISAN provides Rs 6,000/year in 3 installments to eligible landholding farmer families.
                </p>
              </div>
            )}
            {activeStep === 2 && (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                <li><IconCheck size={16} /> Occupation: Farmer — Matched</li>
                <li><IconCheck size={16} /> Landholding record: Yes — Matched</li>
                <li><IconCheck size={16} /> Aadhaar-seeded bank account — Check</li>
              </ul>
            )}
            {activeStep === 3 && (
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: 16, borderRadius: 12 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Form Draft Ready (Printable)</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                  Aadhaar (XXXX-XXXX-4821) + Land Passbook mapped to PM-KISAN fields.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const DEMO_MESSAGES = [
  { role: 'user', text: 'నమస్కారం! నాకు 2 ఎకరాల పొలం ఉంది. రైతు సహాయం పథకం వస్తుందా?' },
  { role: 'assistant', text: 'తప్పకుండా! PM-KISAN కింద సంవత్సరానికి ₹6,000 (3 విడతల్లో) అర్హులైన రైతు కుటుంబాలకు లభిస్తుంది.' },
  { role: 'user', text: 'ఏ డాక్యుమెంట్లు కావాలి?' },
  { role: 'assistant', text: '1. ఆధార్ కార్డు  2. భూమి పట్టాదార్ పాస్‌బుక్  3. ఆధార్ లింక్ అయిన బ్యాంక్ ఖాతా.' },
];

export function LivePhoneDemoSection({ reduceMotion }) {
  const [step, setStep] = useState(1);
  const [playing, setPlaying] = useState(!reduceMotion);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const timer = setInterval(() => {
      setStep((s) => (s >= DEMO_MESSAGES.length ? 1 : s + 1));
    }, 2400);
    return () => clearInterval(timer);
  }, [playing, reduceMotion]);

  return (
    <section className="landing-section" style={{ background: '#EEF2F6' }} aria-labelledby="demo-heading">
      <div className="container grid-2" style={{ alignItems: 'center' }}>
        <div>
          <span className="badge badge-demo">SIMULATED DEMO CONVERSATION</span>
          <h2 id="demo-heading" className="h2-fluid" style={{ marginTop: 12 }}>
            See a real Telugu farmer query in action
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 12 }}>
            No English needed. No middleman needed. A citizen asks in Telugu and immediately hears eligibility rules and required documents.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
            <button type="button" className="btn btn-navy" onClick={() => setPlaying(!playing)}>
              {playing ? 'Pause Demo' : 'Play Demo'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => { setStep(1); setPlaying(true); }}>
              Replay
            </button>
          </div>
        </div>

        <div
          onMouseMove={(e) => {
            if (reduceMotion) return;
            const r = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width - 0.5) * 10;
            const y = ((e.clientY - r.top) / r.height - 0.5) * -10;
            setTilt({ x, y });
          }}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{
            maxWidth: 360,
            width: '100%',
            margin: '0 auto',
            background: '#0B1F3A',
            color: '#fff',
            borderRadius: 32,
            padding: 20,
            border: '6px solid #1E293B',
            boxShadow: 'var(--shadow-lg)',
            transform: reduceMotion ? 'none' : `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', opacity: 0.75, marginBottom: 14 }}>
            <span>JANSAHAYAK • తెలుగు</span>
            <span>{playing ? 'Playing' : 'Paused'}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 270 }}>
            {DEMO_MESSAGES.slice(0, reduceMotion ? DEMO_MESSAGES.length : step).map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  background: m.role === 'user' ? '#138808' : 'rgba(255,255,255,0.12)',
                  padding: '10px 14px',
                  borderRadius: 16,
                  maxWidth: '88%',
                  fontSize: '0.9rem',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { title: 'Voice Assistant', desc: 'Speak or type in regional languages with playback speed controls.', to: '/assistant', icon: IconMic },
  { title: 'Scheme Discovery', desc: '12+ verified central & state welfare schemes with search & filters.', to: '/schemes', icon: IconCompass },
  { title: 'Eligibility Checker', desc: 'One-question-at-a-time JSON rules engine with clear explanations.', to: '/eligibility', icon: IconCheck },
  { title: 'Document Scanner', desc: 'Consent-first upload with masked identifiers (last 4 digits only).', to: '/scanner', icon: IconDocument },
  { title: 'Form Help', desc: 'Field-by-field explanations, editable draft, and printable summary.', to: '/forms', icon: IconClipboard },
  { title: 'Application Tracker', desc: 'Simulated status & rejection-reason decoder in plain language.', to: '/tracker', icon: IconShield },
  { title: 'WhatsApp Simulator', desc: 'Meta-compatible webhook + keyless local WhatsApp chat simulator.', to: '/whatsapp', icon: IconMessage },
];

export function FeaturesGridSection({ reduceMotion }) {
  return (
    <section className="landing-section" aria-labelledby="features-heading">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 id="features-heading" className="h2-fluid">Everything a citizen needs in one place</h2>
        </div>
        <div className="grid-auto">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.to}
                to={f.to}
                className={`card-surface feature-tilt-card ${reduceMotion ? '' : 'tilt-enabled'}`}
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--color-green-soft)', color: 'var(--color-green)', display: 'grid', placeItems: 'center' }}>
                  <Icon size={22} />
                </div>
                <h3 className="h3-fluid">{f.title}</h3>
                <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.94rem', flex: 1 }}>{f.desc}</p>
                <span style={{ color: 'var(--color-green)', fontWeight: 700, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  Open <IconArrowRight size={15} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ImpactAndSliderSection() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section className="landing-section" style={{ background: '#0B1F3A', color: '#fff' }} aria-labelledby="impact-heading">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span className="badge badge-saffron">Illustrative Targets & Goals</span>
          <h2 id="impact-heading" className="h2-fluid" style={{ marginTop: 10 }}>Designed for real-world inclusion</h2>
        </div>

        <div className="grid-auto" style={{ marginBottom: 40 }}>
          <div className="glass-dark" style={{ padding: 24, textAlign: 'center' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FF9933' }}>22</div>
            <div style={{ fontSize: '0.92rem', opacity: 0.85 }}>Scheduled languages mapped (goal: full voice coverage)</div>
          </div>
          <div className="glass-dark" style={{ padding: 24, textAlign: 'center' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#4ADE80' }}>₹0</div>
            <div style={{ fontSize: '0.92rem', opacity: 0.85 }}>Target intermediary fee — direct citizen guidance</div>
          </div>
          <div className="glass-dark" style={{ padding: 24, textAlign: 'center' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFFFFF' }}>4 Steps</div>
            <div style={{ fontSize: '0.92rem', opacity: 0.85 }}>Target flow from voice query to printable form summary</div>
          </div>
        </div>

        <div className="glass-dark" style={{ padding: 24, maxWidth: 760, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontWeight: 700 }}>
            <span style={{ color: '#FCA5A5' }}>Before: Travel, middlemen, confusion</span>
            <span style={{ color: '#4ADE80' }}>With JANSAHAYAK: Speak, understand, apply</span>
          </div>

          <div style={{ position: 'relative', height: 150, borderRadius: 14, overflow: 'hidden', background: '#132F54', border: '1px solid rgba(255,255,255,0.18)' }}>
            <div style={{ position: 'absolute', inset: 0, padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', textAlign: 'right', background: 'linear-gradient(135deg, #064E3B, #138808)' }}>
              <div style={{ maxWidth: '70%' }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Speak • Understand • Apply</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.92 }}>Check eligibility at home in 2 minutes, print or carry exact documents to CSC.</div>
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                width: `${sliderPos}%`,
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #450A0A, #7F1D1D)',
                borderRight: '3px solid #FF9933',
              }}
            >
              <div style={{ padding: 20, width: 320 }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Travel • Middlemen • Confusion</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Repeated trips, complex English forms, and informal fees.</div>
              </div>
            </div>
          </div>

          <label htmlFor="before-after-slider" className="sr-only">Compare before and after experience</label>
          <input
            id="before-after-slider"
            type="range"
            min="10"
            max="90"
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            style={{ width: '100%', marginTop: 14, accentColor: '#FF9933', minHeight: 44 }}
          />
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'Is JANSAHAYAK an official government website?',
    a: 'No. JANSAHAYAK is an independent assistive project and is not affiliated with any government body. Always verify final rules and submit applications on official government portals or Common Service Centres (CSCs).',
  },
  {
    q: 'Will JANSAHAYAK ever ask for my OTP, UPI PIN, or password?',
    a: 'Never. JANSAHAYAK will never ask for OTPs, UPI PINs, bank passwords, or full Aadhaar numbers. Document previews mask identifiers to the last 4 digits only.',
  },
  {
    q: 'Does it work without API keys or paid cloud services?',
    a: 'Yes. Voice uses your browser SpeechRecognition and speechSynthesis with a full text fallback, scheme retrieval uses local TF-IDF scoring, and optional Bhashini/LLM adapters activate only when keys are configured.',
  },
  {
    q: 'What if my regional or tribal language is not fully supported yet?',
    a: 'We label every language honestly (Voice, Text, or Planned). Low-resource languages display a clear notice and fall back to the nearest major language text.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="landing-section" aria-labelledby="faq-heading">
      <div className="container" style={{ maxWidth: 820 }}>
        <h2 id="faq-heading" className="h2-fluid" style={{ textAlign: 'center', marginBottom: 28 }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="card-surface" style={{ padding: 0, overflow: 'hidden' }}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    minHeight: 54,
                    padding: '14px 20px',
                    background: 'transparent',
                    border: 0,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textAlign: 'left',
                    fontFamily: 'inherit',
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: 'var(--color-navy)',
                    cursor: 'pointer',
                  }}
                >
                  <span>{item.q}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div style={{ padding: '0 20px 16px', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
