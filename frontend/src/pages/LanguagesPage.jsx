import React, { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { LoadingState, ErrorState } from '../components/ui/StateViews';

export default function LanguagesPage() {
  const { setLanguage, t } = useApp();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/languages')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Failed to load languages'))))
      .then((d) => setList(d.languages || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell title={t('navLanguages')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface">
          <h1 className="h2-fluid">Honest Language Coverage</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 6 }}>
            We never claim full support where data is still missing. All 22 scheduled languages plus low-resource regional & tribal languages are listed transparently below.
          </p>
        </div>

        {loading && <LoadingState label="Loading language registry..." />}
        {error && <ErrorState message={error} />}

        <div className="grid-auto">
          {list.map((lang) => (
            <div key={lang.code} className="card-surface" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1.1rem' }}>{lang.native_name}</strong>
                <span className={`badge ${lang.status === 'voice_full' ? 'badge-green' : lang.status === 'text_only' ? 'badge-navy' : 'badge-saffron'}`}>
                  {lang.status === 'voice_full' ? 'Voice + Text' : lang.status === 'text_only' ? 'Text Only' : 'Planned'}
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                {lang.english_name} • Script: {lang.script} • {lang.scheduled ? 'Scheduled (8th Schedule)' : 'Regional / Tribal'}
              </div>
              {lang.note && (
                <div style={{ fontSize: '0.84rem', color: '#92400E', background: '#FEF3C7', padding: '6px 10px', borderRadius: 6 }}>
                  {lang.note} (Fallback: {lang.fallback_code.toUpperCase()})
                </div>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                style={{ marginTop: 'auto' }}
                onClick={() => setLanguage(lang.code)}
              >
                Use {lang.english_name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
