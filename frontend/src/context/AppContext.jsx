import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const DEFAULT_STRINGS = {
  appName: 'JANSAHAYAK',
  tagline: 'Government Benefits. Your Language. Your Voice.',
  startSpeaking: 'Start Speaking',
  exploreSchemes: 'Explore Government Schemes',
  navHome: 'Home',
  navAssistant: 'Voice Assistant',
  navSchemes: 'Schemes',
  navEligibility: 'Eligibility',
  navScanner: 'Doc Scanner',
  navForms: 'Form Help',
  navTracker: 'Tracker',
  navWhatsapp: 'WhatsApp',
  navDashboard: 'Dashboard',
  navLanguages: 'Languages',
  disclaimer: 'Independent assistive project. Not affiliated with any government body.',
  demoBadge: 'SIMULATED DEMO',
  reduceMotion: 'Reduce motion',
  assistedMode: 'Assisted Mode',
  textSizeLabel: 'Text size',
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [language, setLanguageState] = useState(() => localStorage.getItem('js_lang') || 'en');
  const [languages, setLanguages] = useState([]);
  const [strings, setStrings] = useState(DEFAULT_STRINGS);
  const [fallbackNotice, setFallbackNotice] = useState(null);
  const [textSize, setTextSizeState] = useState(() => localStorage.getItem('js_text_size') || 'normal');
  const [reduceMotion, setReduceMotionState] = useState(() => {
    const saved = localStorage.getItem('js_reduce_motion');
    if (saved !== null) return saved === 'true';
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });
  const [assistedMode, setAssistedModeState] = useState(() => localStorage.getItem('js_assisted') === 'true');
  const [speechRate, setSpeechRate] = useState(1.0);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const announce = useCallback((msg) => {
    setLiveAnnouncement('');
    requestAnimationFrame(() => setLiveAnnouncement(msg));
  }, []);

  useEffect(() => {
    fetch('/api/languages')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setLanguages(data.languages || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`/api/languages/${encodeURIComponent(language)}/strings`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (!active) return;
        setStrings({ ...DEFAULT_STRINGS, ...(data.strings || {}) });
        setFallbackNotice(data.fallback_notice || null);
      })
      .catch(() => {
        if (active) setStrings(DEFAULT_STRINGS);
      });
    return () => {
      active = false;
    };
  }, [language]);

  useEffect(() => {
    const scaleMap = { normal: '1', large: '1.14', xlarge: '1.28' };
    const effective = assistedMode && textSize === 'normal' ? 'large' : textSize;
    document.documentElement.style.setProperty('--text-scale', scaleMap[effective] || '1');
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
    document.documentElement.classList.toggle('assisted-mode', assistedMode);
  }, [textSize, reduceMotion, assistedMode]);

  const setLanguage = (code) => {
    setLanguageState(code);
    localStorage.setItem('js_lang', code);
    announce(`Language switched to ${code}`);
  };

  const setTextSize = (size) => {
    setTextSizeState(size);
    localStorage.setItem('js_text_size', size);
  };

  const setReduceMotion = (val) => {
    setReduceMotionState(val);
    localStorage.setItem('js_reduce_motion', String(val));
  };

  const setAssistedMode = (val) => {
    setAssistedModeState(val);
    localStorage.setItem('js_assisted', String(val));
    if (val) setSpeechRate(0.75);
  };

  const t = useCallback((key, fallback) => strings[key] || fallback || DEFAULT_STRINGS[key] || key, [strings]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        languages,
        strings,
        t,
        fallbackNotice,
        textSize,
        setTextSize,
        reduceMotion,
        setReduceMotion,
        assistedMode,
        setAssistedMode,
        speechRate,
        setSpeechRate,
        announce,
      }}
    >
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
