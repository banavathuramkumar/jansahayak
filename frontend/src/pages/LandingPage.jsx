import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../context/AppContext';
import { useShouldUse3D } from '../utils/webgl';
import {
  HeroOrb2DFallback,
  LanguageGlobe2DFallback,
  TrustShield2DFallback,
} from '../components/landing/Landing2DFallbacks';
import {
  HowItWorksSection,
  LivePhoneDemoSection,
  FeaturesGridSection,
  ImpactAndSliderSection,
  FaqSection,
} from '../components/landing/LandingSections';
import { IconMic, IconMenu, IconClose, IconShield, IconCheck } from '../components/ui/Icons';
import './LandingPage.css';

gsap.registerPlugin(ScrollTrigger);

const HeroOrb3D = lazy(() => import('../components/three/HeroOrb3D'));
const LanguageGlobe3D = lazy(() => import('../components/three/LanguageGlobe3D'));
const TrustShield3D = lazy(() => import('../components/three/TrustShield3D'));

const HELLOS = [
  { text: 'नमस्ते', top: '12%', left: '8%', delay: '0s' },
  { text: 'నమస్కారం', top: '18%', right: '6%', delay: '0.6s' },
  { text: 'வணக்கம்', top: '68%', left: '5%', delay: '1.1s' },
  { text: 'ನಮಸ್ಕಾರ', top: '74%', right: '8%', delay: '1.6s' },
  { text: 'നമസ്കാരം', top: '42%', left: '2%', delay: '2.0s' },
  { text: 'নমস্কার', top: '40%', right: '3%', delay: '2.4s' },
  { text: 'નમસ્તે', top: '84%', left: '42%', delay: '2.9s' },
];

const SCHEDULED_BADGES = [
  { name: 'हिन्दी (Hindi)', status: 'Voice' },
  { name: 'తెలుగు (Telugu)', status: 'Voice' },
  { name: 'தமிழ் (Tamil)', status: 'Voice' },
  { name: 'ಕನ್ನಡ (Kannada)', status: 'Voice' },
  { name: 'മലയാളം (Malayalam)', status: 'Voice' },
  { name: 'বাংলা (Bengali)', status: 'Voice' },
  { name: 'मराठी (Marathi)', status: 'Voice' },
  { name: 'ગુજરાતી (Gujarati)', status: 'Text' },
  { name: 'ਪੰਜਾਬੀ (Punjabi)', status: 'Text' },
  { name: 'ଓଡ଼ିଆ (Odia)', status: 'Text' },
  { name: 'অসমীয়া (Assamese)', status: 'Text' },
  { name: 'اردو (Urdu)', status: 'Text' },
  { name: 'नेपाली (Nepali)', status: 'Text' },
  { name: 'मैथिली (Maithili)', status: 'Text' },
  { name: 'कोंकणी (Konkani)', status: 'Text' },
  { name: 'سنڌي (Sindhi)', status: 'Planned' },
  { name: 'कॉशुर (Kashmiri)', status: 'Planned' },
  { name: 'डोगरी (Dogri)', status: 'Planned' },
  { name: 'बड़ो (Bodo)', status: 'Planned' },
  { name: 'মৈতৈলোন্ (Manipuri)', status: 'Planned' },
  { name: 'संस्कृतम् (Sanskrit)', status: 'Planned' },
  { name: 'ᱥᱟᱱᱛᱟᱲᱤ (Santali)', status: 'Planned' },
];

export default function LandingPage() {
  const { language, setLanguage, t, reduceMotion, setReduceMotion } = useApp();
  const use3D = useShouldUse3D(reduceMotion);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [micAmplitude, setMicAmplitude] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const amplitudeRef = useRef(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.from('.hero-word', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
    };
  }, [reduceMotion]);

  const toggleLiveMicPreview = async () => {
    if (micActive) {
      setMicActive(false);
      amplitudeRef.current = 0;
      setMicAmplitude(0);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const tick = () => {
        if (!stream.active) return;
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length / 255;
        amplitudeRef.current = avg;
        setMicAmplitude(avg);
        requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setMicActive(false);
    }
  };

  const headlineWords = t('tagline').split(' ');

  return (
    <div>
      <a href="#hero-main" className="skip-link">Skip to main content</a>

      <header className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', textDecoration: 'none', fontWeight: 800 }}>
            <span style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg, #FF9933, #138808)', display: 'grid', placeItems: 'center' }}>ज</span>
            <span>JANSAHAYAK</span>
          </Link>

          <nav className="desktop-nav-links" style={{ display: 'flex', alignItems: 'center', gap: 16 }} aria-label="Main navigation">
            <Link to="/assistant" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>{t('navAssistant')}</Link>
            <Link to="/schemes" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>{t('navSchemes')}</Link>
            <Link to="/eligibility" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>{t('navEligibility')}</Link>
            <Link to="/languages" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>{t('navLanguages')}</Link>

            <label htmlFor="landing-lang" className="sr-only">Language</label>
            <select
              id="landing-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="select-field"
              style={{ width: 'auto', minWidth: 118, padding: '6px 10px', fontSize: '0.88rem' }}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="te">తెలుగు</option>
              <option value="ta">தமிழ்</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="ml">മലയാളം</option>
              <option value="bn">বাংলা</option>
              <option value="mr">मराठी</option>
            </select>

            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => setReduceMotion(!reduceMotion)}
              aria-pressed={reduceMotion}
            >
              {t('reduceMotion')}
            </button>
          </nav>

          <button
            type="button"
            className="btn btn-secondary mobile-menu-btn"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
          >
            <IconMenu />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '1.2rem' }}>JANSAHAYAK</strong>
            <button type="button" className="btn btn-secondary" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <IconClose />
            </button>
          </div>
          <Link to="/assistant" className="btn btn-primary" onClick={() => setMenuOpen(false)}>{t('startSpeaking')}</Link>
          <Link to="/schemes" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>{t('exploreSchemes')}</Link>
          <Link to="/eligibility" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>{t('navEligibility')}</Link>
          <Link to="/scanner" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>{t('navScanner')}</Link>
          <Link to="/dashboard" className="btn btn-secondary" onClick={() => setMenuOpen(false)}>{t('navDashboard')}</Link>
          <button
            type="button"
            className="btn btn-saffron"
            onClick={() => setReduceMotion(!reduceMotion)}
          >
            {t('reduceMotion')}: {reduceMotion ? 'ON' : 'OFF'}
          </button>
        </div>
      )}

      <main id="hero-main">
        {/* 1. HERO */}
        <section ref={heroRef} className="landing-hero">
          <div className="container grid-2" style={{ alignItems: 'center', position: 'relative', zIndex: 2 }}>
            <div>
              <span className="badge badge-saffron" style={{ marginBottom: 14 }}>
                Voice-First • Multilingual • Zero Middlemen
              </span>
              <h1 className="h1-fluid" style={{ color: '#fff' }}>
                {headlineWords.map((w, i) => (
                  <span key={i} className="hero-word" style={{ display: 'inline-block', marginRight: '0.28em' }}>
                    {w}
                  </span>
                ))}
              </h1>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.86)', marginTop: 18, maxWidth: 560 }}>
                {t('heroSub')}
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
                <Link to="/assistant" className="btn btn-primary" style={{ padding: '14px 26px', fontSize: '1.02rem' }}>
                  <IconMic size={20} /> {t('startSpeaking')}
                </Link>
                <Link to="/schemes" className="btn btn-secondary" style={{ padding: '14px 24px', fontSize: '1.02rem' }}>
                  {t('exploreSchemes')}
                </Link>
              </div>
              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.85rem', padding: '6px 12px' }}
                  onClick={toggleLiveMicPreview}
                >
                  {micActive ? 'Live Mic Orb Active (Click to stop)' : 'Optional: Test Orb with Live Microphone'}
                </button>
              </div>
            </div>

            <div style={{ position: 'relative', minHeight: 340, display: 'grid', placeItems: 'center' }}>
              {HELLOS.map((h, idx) => (
                <span
                  key={idx}
                  className="hello-bubble"
                  style={{
                    top: h.top,
                    left: h.left,
                    right: h.right,
                    animationDelay: h.delay,
                    animationPlayState: reduceMotion ? 'paused' : 'running',
                  }}
                >
                  {h.text}
                </span>
              ))}
              {use3D ? (
                <Suspense fallback={<HeroOrb2DFallback amplitude={micAmplitude} />}>
                  <HeroOrb3D amplitudeRef={amplitudeRef} />
                </Suspense>
              ) : (
                <HeroOrb2DFallback amplitude={micAmplitude} />
              )}
            </div>
          </div>
        </section>

        {/* 2. MANY LANGUAGES. ONE VOICE. */}
        <section className="landing-section" aria-labelledby="lang-section-heading">
          <div className="container">
            <div className="grid-2" style={{ alignItems: 'center', marginBottom: 32 }}>
              <div>
                <span className="badge badge-navy">Honest Language Coverage</span>
                <h2 id="lang-section-heading" className="h2-fluid" style={{ marginTop: 10 }}>
                  Many languages. One voice.
                </h2>
                <p style={{ color: 'var(--color-text-muted)', marginTop: 12 }}>
                  All 22 scheduled Indian languages are mapped with transparent status chips: Voice, Text fallback, or Planned community data collection.
                </p>
                <Link to="/languages" className="btn btn-navy" style={{ marginTop: 14 }}>
                  View Full Language Coverage
                </Link>
              </div>
              <div>
                {use3D ? (
                  <Suspense fallback={<LanguageGlobe2DFallback />}>
                    <LanguageGlobe3D />
                  </Suspense>
                ) : (
                  <LanguageGlobe2DFallback />
                )}
              </div>
            </div>

            <div className="marquee-wrapper" style={{ overflow: 'hidden', padding: '12px 0' }}>
              <div className="marquee-track" style={reduceMotion ? { animation: 'none', flexWrap: 'wrap', width: '100%' } : undefined}>
                {(reduceMotion ? SCHEDULED_BADGES : [...SCHEDULED_BADGES, ...SCHEDULED_BADGES]).map((item, idx) => (
                  <div
                    key={idx}
                    className="card-surface"
                    style={{ padding: '10px 16px', display: 'inline-flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}
                  >
                    <strong>{item.name}</strong>
                    <span className={`badge ${item.status === 'Voice' ? 'badge-green' : item.status === 'Text' ? 'badge-navy' : 'badge-saffron'}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. HOW IT WORKS */}
        <HowItWorksSection reduceMotion={reduceMotion} />

        {/* 4. LIVE PHONE DEMO */}
        <LivePhoneDemoSection reduceMotion={reduceMotion} />

        {/* 5. FEATURES */}
        <FeaturesGridSection reduceMotion={reduceMotion} />

        {/* 6. IMPACT & BEFORE/AFTER SLIDER */}
        <ImpactAndSliderSection />

        {/* 7. TRUST & PRIVACY */}
        <section className="landing-section" style={{ background: '#F8FAFC' }} aria-labelledby="trust-heading">
          <div className="container grid-2" style={{ alignItems: 'center' }}>
            <div>
              {use3D ? (
                <Suspense fallback={<TrustShield2DFallback />}>
                  <TrustShield3D />
                </Suspense>
              ) : (
                <TrustShield2DFallback />
              )}
            </div>
            <div>
              <span className="badge badge-green"><IconShield size={14} /> Privacy by Design</span>
              <h2 id="trust-heading" className="h2-fluid" style={{ marginTop: 10 }}>
                Built for citizen trust and safety
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: '18px 0 0', display: 'grid', gap: 12 }}>
                <li style={{ display: 'flex', gap: 10 }}><IconCheck size={20} style={{ color: 'var(--color-green)', flexShrink: 0 }} /> Explicit consent before scanning any document.</li>
                <li style={{ display: 'flex', gap: 10 }}><IconCheck size={20} style={{ color: 'var(--color-green)', flexShrink: 0 }} /> Identifiers masked to last 4 digits only (XXXX-XXXX-1234).</li>
                <li style={{ display: 'flex', gap: 10 }}><IconCheck size={20} style={{ color: 'var(--color-green)', flexShrink: 0 }} /> Never asks for OTPs, UPI PINs, or portal passwords.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <FaqSection />

        {/* 9. FINAL CTA */}
        <section className="landing-section" style={{ background: 'linear-gradient(135deg, #0B1F3A, #138808)', color: '#fff', textAlign: 'center' }}>
          <div className="container">
            <h2 className="h2-fluid">Ready to discover your welfare benefits?</h2>
            <p style={{ maxWidth: 560, margin: '12px auto 24px', opacity: 0.9 }}>
              Start in your own language with voice or text — completely free, keyless, and private.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/assistant" className="btn btn-saffron">{t('startSpeaking')}</Link>
              <Link to="/schemes" className="btn btn-secondary">{t('exploreSchemes')}</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span><strong>JANSAHAYAK (जनसहायक)</strong> — {t('disclaimer')}</span>
          <span>No OTP, UPI PIN, or passwords ever requested.</span>
        </div>
      </footer>
    </div>
  );
}
