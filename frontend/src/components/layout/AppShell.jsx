import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  IconHome,
  IconMic,
  IconCompass,
  IconCheck,
  IconDocument,
  IconClipboard,
  IconMessage,
  IconUser,
  IconGlobe,
  IconShield,
} from '../ui/Icons';

const CORE_LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
];

export default function AppShell({ children, title }) {
  const {
    language,
    setLanguage,
    t,
    fallbackNotice,
    textSize,
    setTextSize,
    reduceMotion,
    setReduceMotion,
    assistedMode,
    setAssistedMode,
  } = useApp();

  const navItems = [
    { to: '/', label: t('navHome'), icon: IconHome },
    { to: '/assistant', label: t('navAssistant'), icon: IconMic },
    { to: '/schemes', label: t('navSchemes'), icon: IconCompass },
    { to: '/eligibility', label: t('navEligibility'), icon: IconCheck },
    { to: '/scanner', label: t('navScanner'), icon: IconDocument },
    { to: '/forms', label: t('navForms'), icon: IconClipboard },
    { to: '/tracker', label: t('navTracker'), icon: IconShield },
    { to: '/whatsapp', label: t('navWhatsapp'), icon: IconMessage },
    { to: '/dashboard', label: t('navDashboard'), icon: IconUser },
    { to: '/languages', label: t('navLanguages'), icon: IconGlobe },
  ];

  const mobileItems = [
    { to: '/assistant', label: 'Speak', icon: IconMic },
    { to: '/schemes', label: 'Schemes', icon: IconCompass },
    { to: '/eligibility', label: 'Check', icon: IconCheck },
    { to: '/scanner', label: 'Scan', icon: IconDocument },
    { to: '/dashboard', label: 'Menu', icon: IconUser },
  ];

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <aside className="app-sidebar" aria-label="Primary navigation">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', textDecoration: 'none', marginBottom: 24 }}>
          <span style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #FF9933, #138808)', display: 'grid', placeItems: 'center', fontWeight: 800 }}>
            ज
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '0.02em' }}>JANSAHAYAK</div>
            <div style={{ fontSize: '0.72rem', opacity: 0.75 }}>जनसहायक • Citizen Assist</div>
          </div>
        </Link>

        <nav style={{ flex: 1 }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.14)', fontSize: '0.78rem', opacity: 0.8 }}>
          {t('disclaimer')}
        </div>
      </aside>

      <div className="app-main">
        <header className="app-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/" style={{ fontWeight: 800, color: 'var(--color-navy)', textDecoration: 'none', fontSize: '1rem' }}>
              {title || 'JANSAHAYAK'}
            </Link>
            {assistedMode && <span className="badge badge-green">Assisted Mode</span>}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <label htmlFor="shell-lang-select" className="sr-only">Select language</label>
            <select
              id="shell-lang-select"
              className="select-field"
              style={{ width: 'auto', minWidth: 130, padding: '6px 10px', fontSize: '0.88rem' }}
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Select language"
            >
              {CORE_LANGS.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>

            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => setTextSize(textSize === 'normal' ? 'large' : textSize === 'large' ? 'xlarge' : 'normal')}
              aria-label={`Change text size (current: ${textSize})`}
            >
              A+ ({textSize})
            </button>

            <button
              type="button"
              className={`btn ${reduceMotion ? 'btn-navy' : 'btn-secondary'}`}
              style={{ padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => setReduceMotion(!reduceMotion)}
              aria-pressed={reduceMotion}
            >
              {t('reduceMotion')}
            </button>

            <button
              type="button"
              className={`btn ${assistedMode ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => setAssistedMode(!assistedMode)}
              aria-pressed={assistedMode}
            >
              {t('assistedMode')}
            </button>
          </div>
        </header>

        {fallbackNotice && (
          <div style={{ background: '#FEF3C7', color: '#92400E', padding: '8px 16px', fontSize: '0.85rem', borderBottom: '1px solid #F59E0B' }} role="note">
            {fallbackNotice}
          </div>
        )}

        <main id="main-content" className="app-content">
          {children}
        </main>

        <footer className="site-footer no-print">
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <span><strong>JANSAHAYAK (जनसहायक)</strong> — {t('disclaimer')}</span>
            <span>No OTP, UPI PIN, or passwords ever requested.</span>
          </div>
        </footer>
      </div>

      <nav className="mobile-bottom-nav no-print" aria-label="Mobile navigation">
        {mobileItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
