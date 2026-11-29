import React, { useEffect, useRef, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { IconMic, IconVolume, IconAlert } from '../components/ui/Icons';
import { LoadingState } from '../components/ui/StateViews';
import { indicToPhonetic } from '../utils/indicPhonetics';

const BCP47_MAP = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  bn: 'bn-IN',
  mr: 'mr-IN',
};

export default function AssistantPage() {
  const { language, setLanguage, t, speechRate, setSpeechRate, announce, assistedMode, reduceMotion } = useApp();
  const [micState, setMicState] = useState('idle'); // idle | listening | thinking | speaking | error
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([]);
  const [detected, setDetected] = useState(null);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const [ttsNotice, setTtsNotice] = useState('');
  const [voices, setVoices] = useState([]);
  const [pausedSpeech, setPausedSpeech] = useState(false);
  const [lastReply, setLastReply] = useState('');
  const [lastReplyLang, setLastReplyLang] = useState('en');
  const [spokenLang, setSpokenLang] = useState('auto'); // 'auto' | 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'ml' | 'bn' | 'mr'
  const [micHint, setMicHint] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceSupported(false);
    }
    if ('speechSynthesis' in window) {
      const loadVoices = () => setVoices(window.speechSynthesis.getVoices() || []);
      loadVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
        recognitionRef.current?.stop?.();
        window.speechSynthesis?.cancel?.();
      };
    }
    return () => {
      recognitionRef.current?.stop?.();
      window.speechSynthesis?.cancel?.();
    };
  }, []);

  const speakText = (text, langOverride) => {
    if (!('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume?.();

    const ttsLang = langOverride || lastReplyLang || language;
    const bcp47 = BCP47_MAP[ttsLang] || 'en-IN';
    const freshVoices = window.speechSynthesis.getVoices() || [];
    const available = freshVoices.length > 0 ? freshVoices : voices;
    const matchedVoice = available.find((v) => v.lang?.toLowerCase() === bcp47.toLowerCase())
      || available.find((v) => v.lang?.toLowerCase().startsWith(ttsLang.toLowerCase()));

    let spokenText = text;
    let spokenLang = bcp47;
    let chosenVoice = matchedVoice || null;

    if (ttsLang !== 'en' && !matchedVoice) {
      spokenText = indicToPhonetic(text);
      spokenLang = 'en-IN';
      chosenVoice = available.find((v) => v.lang?.toLowerCase() === 'en-in')
        || available.find((v) => v.lang?.toLowerCase().startsWith('en'))
        || available[0]
        || null;
      setTtsNotice(`No native ${bcp47} voice pack is installed in this browser/OS. Playing phonetic audio fallback while displaying the ${ttsLang.toUpperCase()} reply below.`);
    } else {
      setTtsNotice('');
    }

    const utter = new SpeechSynthesisUtterance(spokenText);
    utter.lang = spokenLang;
    if (chosenVoice) utter.voice = chosenVoice;
    utter.rate = assistedMode ? 0.75 : speechRate;
    utter.onstart = () => {
      setMicState('speaking');
      announce('Assistant speaking');
    };
    utter.onend = () => {
      setMicState('idle');
      setPausedSpeech(false);
    };
    utter.onerror = () => setMicState('idle');

    // Defer slightly so Chrome does not drop the new utterance right after cancel()
    setTimeout(() => {
      window.speechSynthesis.speak(utter);
    }, 40);
  };

  const sendQuery = async (queryText, confidence = 1.0) => {
    const trimmed = queryText.trim();
    if (!trimmed) {
      setMessages((prev) => [...prev, { role: 'assistant', text: t('didNotUnderstand') }]);
      return;
    }

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setMicState('thinking');
    announce('Thinking');

    try {
      const effectiveHint = spokenLang !== 'auto'
        ? (BCP47_MAP[spokenLang] || spokenLang)
        : (BCP47_MAP[language] || language);
      const res = await fetch('/api/assistant/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          language,
          recognition_hint: effectiveHint,
          confidence,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      setDetected(data.detection);
      setLastReply(data.reply);
      const replyLang = data.response_language || data.detection?.detected_code || language;
      setLastReplyLang(replyLang);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply,
          replyLang,
          matches: data.matches || [],
          notice: data.notice,
        },
      ]);
      setMicState('idle');
      speakText(data.reply, replyLang);
    } catch {
      setMicState('error');
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Network error. Please try again.' },
      ]);
    }
  };

  const startListening = (langOverride) => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceSupported(false);
      setMicState('idle');
      return;
    }
    setMicHint('');
    try {
      const rec = new SpeechRec();
      const targetLang = langOverride || (spokenLang === 'auto' ? language : spokenLang);
      rec.lang = BCP47_MAP[targetLang] || 'en-IN';
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      recognitionRef.current = rec;

      rec.onstart = () => {
        setMicState('listening');
        announce('Listening for your voice');
      };
      rec.onresult = (event) => {
        const result = event.results[event.results.length - 1];
        const transcript = result[0].transcript;
        const conf = result[0].confidence || 0.9;
        setInputText(transcript);
        if (result.isFinal) {
          sendQuery(transcript, conf);
        }
      };
      rec.onerror = (event) => {
        const err = event?.error || '';
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          setMicHint('Microphone permission was blocked. Please allow mic access or type below.');
        } else if (err === 'no-speech') {
          setMicHint('No speech was heard. Tap the mic and speak clearly, or select your spoken language above.');
        } else if (err === 'language-not-supported') {
          setMicHint(`Browser speech recognition does not support ${rec.lang}; try Auto (Hinglish/Tenglish) or type below.`);
        } else {
          setMicHint('Could not capture voice cleanly. Please try again or type below.');
        }
        setMicState('idle');
      };
      rec.onend = () => {
        setMicState((prev) => (prev === 'listening' ? 'idle' : prev));
      };
      rec.start();
    } catch {
      setVoiceSupported(false);
      setMicState('idle');
    }
  };

  const stopAll = () => {
    recognitionRef.current?.stop?.();
    window.speechSynthesis?.cancel?.();
    setMicState('idle');
    setPausedSpeech(false);
    announce('Stopped');
  };

  const togglePauseSpeech = () => {
    if (!('speechSynthesis' in window)) return;
    if (pausedSpeech) {
      window.speechSynthesis.resume();
      setPausedSpeech(false);
    } else {
      window.speechSynthesis.pause();
      setPausedSpeech(true);
    }
  };

  return (
    <AppShell title={t('navAssistant')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge badge-demo">{t('demoBadge')}</span>
            <h1 className="h2-fluid" style={{ marginTop: 8 }}>{t('navAssistant')}</h1>
            <p style={{ margin: '4px 0 0', color: 'var(--color-text-muted)' }}>{t('voicePrompt')}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-navy" role="status">State: {micState}</span>
            {[0.75, 1.0, 1.25].map((r) => (
              <button
                key={r}
                type="button"
                className={`btn ${speechRate === r ? 'btn-navy' : 'btn-secondary'}`}
                style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                onClick={() => setSpeechRate(r)}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>

        {!voiceSupported && (
          <div className="card-surface" style={{ background: '#FEF3C7', borderColor: '#F59E0B', color: '#92400E', display: 'flex', gap: 10, alignItems: 'center' }} role="note">
            <IconAlert size={20} />
            <span>Voice is not available for this language in your browser, please type below.</span>
          </div>
        )}

        {ttsNotice && (
          <div className="card-surface" style={{ background: '#EFF6FF', borderColor: '#93C5FD', color: '#1E3A8A', display: 'flex', gap: 10, alignItems: 'center' }} role="status">
            <IconVolume size={20} />
            <span>{ttsNotice}</span>
          </div>
        )}

        {detected && (
          <div className="card-surface" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, padding: '12px 16px' }}>
            <span>
              Detected: <strong>{detected.detected_name} ({detected.native_name})</strong>
              {detected.is_mixed ? ' • Mixed script' : ''}. Wrong? Change:
            </span>
            <select
              aria-label="Override detected language"
              className="select-field"
              style={{ width: 'auto', minWidth: 150 }}
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="ml">മലയാളം (Malayalam)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="mr">मराठी (Marathi)</option>
            </select>
          </div>
        )}

        {/* Mic & Waveform Card */}
        <div className="glass-dark" style={{ padding: 28, textAlign: 'center' }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.8)', marginBottom: 8 }}>
              Speaking in (works even if UI is in English):
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
              {[
                { code: 'auto', label: 'Auto' },
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'te', label: 'తెలుగు' },
                { code: 'ta', label: 'தமிழ்' },
                { code: 'kn', label: 'ಕನ್ನಡ' },
                { code: 'ml', label: 'മലയാളം' },
                { code: 'bn', label: 'বাংলা' },
                { code: 'mr', label: 'मराठी' },
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setSpokenLang(item.code);
                    if (micState === 'listening') {
                      recognitionRef.current?.stop?.();
                      setTimeout(() => startListening(item.code === 'auto' ? language : item.code), 80);
                    }
                  }}
                  style={{
                    padding: '6px 12px',
                    minHeight: 36,
                    borderRadius: 999,
                    border: spokenLang === item.code ? '2px solid #FF9933' : '1px solid rgba(255,255,255,0.28)',
                    background: spokenLang === item.code ? '#FF9933' : 'rgba(255,255,255,0.08)',
                    color: spokenLang === item.code ? '#0B1F3A' : '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => (micState === 'listening' ? stopAll() : startListening())}
            aria-label={micState === 'listening' ? 'Stop listening' : 'Start speaking'}
            style={{
              width: 96,
              height: 96,
              borderRadius: '50%',
              border: '4px solid #FF9933',
              background: micState === 'listening' ? '#DC2626' : '#138808',
              color: '#fff',
              cursor: 'pointer',
              display: 'inline-grid',
              placeItems: 'center',
              boxShadow: micState === 'listening' && !reduceMotion ? '0 0 0 14px rgba(220,38,38,0.28)' : '0 10px 24px rgba(0,0,0,0.35)',
              transition: 'transform 0.2s ease, background-color 0.2s ease',
            }}
          >
            <IconMic size={38} />
          </button>

          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => speakText(lastReply)} disabled={!lastReply}>
              <IconVolume size={16} /> Repeat
            </button>
            <button type="button" className="btn btn-secondary" onClick={togglePauseSpeech} disabled={micState !== 'speaking'}>
              {pausedSpeech ? 'Resume' : 'Pause'}
            </button>
            <button type="button" className="btn btn-saffron" onClick={stopAll}>
              Stop / Interrupt
            </button>
          </div>
          {micHint && (
            <div style={{ marginTop: 12, fontSize: '0.85rem', color: '#FDE68A' }} role="status">
              {micHint}
            </div>
          )}
        </div>

        {/* Text Input & Quick Sample Prompts */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuery(inputText);
            setInputText('');
          }}
          className="card-surface"
          style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}
        >
          <label htmlFor="assistant-text-input" className="sr-only">Type your question</label>
          <input
            id="assistant-text-input"
            type="text"
            className="input-field"
            style={{ flex: 1, minWidth: 220 }}
            placeholder="Type in English, हिन्दी, తెలుగు, or Hinglish (e.g. 'mujhe kisan yojana chahiye')..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Send</button>
        </form>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            'PM Kisan farmer scheme documents',
            'mujhe pension yojana chahiye',
            'నాకు రైతు భరోసా అర్హత చెప్పండి',
            'Ayushman Bharat hospital cover',
          ].map((sample) => (
            <button key={sample} type="button" className="btn btn-secondary" style={{ fontSize: '0.84rem' }} onClick={() => sendQuery(sample)}>
              {sample}
            </button>
          ))}
        </div>

        {micState === 'thinking' && <LoadingState label="Searching verified scheme rules..." />}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map((m, idx) => (
            <div
              key={idx}
              className="card-surface"
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'stretch',
                background: m.role === 'user' ? '#ECFDF5' : '#FFFFFF',
                borderColor: m.role === 'user' ? '#10B981' : 'var(--color-neutral-200)',
                maxWidth: m.role === 'user' ? '85%' : '100%',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                  {m.role === 'user' ? 'You' : 'JANSAHAYAK Assistant'}
                </span>
                {m.role === 'assistant' && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '4px 10px', fontSize: '0.78rem', minHeight: 32 }}
                    onClick={() => speakText(m.text, m.replyLang || lastReplyLang)}
                    aria-label="Listen to this reply"
                  >
                    <IconVolume size={14} /> Listen
                  </button>
                )}
              </div>
              <div>{m.text}</div>
              {m.notice && <div style={{ marginTop: 8, fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{m.notice}</div>}
              {m.matches && m.matches.length > 0 && (
                <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {m.matches.map((s) => (
                    <a key={s.id} href={s.official_link} target="_blank" rel="noreferrer" className="badge badge-navy" style={{ textDecoration: 'none' }}>
                      {s.names[language] || s.names.en} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
