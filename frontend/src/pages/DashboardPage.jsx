import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { ErrorState, LoadingState } from '../components/ui/StateViews';
import { IconMic } from '../components/ui/Icons';

export default function DashboardPage() {
  const { language, t, assistedMode, setAssistedMode } = useApp();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  const load = () => {
    setLoading(true);
    setError(null);
    fetch('/api/dashboard')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Failed to load dashboard'))))
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const deleteData = async () => {
    const res = await fetch('/api/dashboard/data', { method: 'DELETE' });
    if (res.ok) {
      setStatusMsg('All saved schemes and local preferences have been deleted.');
      load();
    }
  };

  return (
    <AppShell title={t('navDashboard')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 className="h2-fluid">{t('navDashboard')}</h1>
            <p style={{ margin: '4px 0 0', color: 'var(--color-text-muted)' }}>
              Your saved schemes, alerts, assisted mode, and privacy controls.
            </p>
          </div>
          <Link to="/assistant" className="btn btn-primary">
            <IconMic size={18} /> Open Voice Assistant
          </Link>
        </div>

        {statusMsg && (
          <div className="card-surface" style={{ background: '#ECFDF5', borderColor: '#10B981' }} role="status">
            {statusMsg}
          </div>
        )}

        {loading && <LoadingState label="Loading citizen dashboard..." />}
        {error && <ErrorState message={error} onRetry={load} />}

        {data && (
          <>
            <div className="grid-2">
              <div className="card-surface">
                <h2 className="h3-fluid">Assisted Mode &amp; Privacy</h2>
                <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
                  Assisted Mode enlarges text, slows speech to 0.75x, and highlights step-by-step controls for elders or CSC helpers.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                  <button type="button" className={`btn ${assistedMode ? 'btn-primary' : 'btn-navy'}`} onClick={() => setAssistedMode(!assistedMode)}>
                    Assisted Mode: {assistedMode ? 'ON' : 'OFF'}
                  </button>
                  <button type="button" className="btn btn-secondary" style={{ color: 'var(--color-danger)', borderColor: '#FCA5A5' }} onClick={deleteData}>
                    Delete My Local Data
                  </button>
                </div>
              </div>

              <div className="card-surface">
                <h2 className="h3-fluid">Notifications</h2>
                <ul style={{ paddingLeft: 18, marginTop: 10 }}>
                  {data.notifications.map((n) => (
                    <li key={n.id} style={{ marginBottom: 8 }}>
                      <strong>{n.title}:</strong> {n.message}
                    </li>
                  ))}
                </ul>
                <Link to="/tracker" className="btn btn-secondary" style={{ marginTop: 8 }}>
                  View {data.applications_count} Simulated Applications
                </Link>
              </div>
            </div>

            <div className="card-surface">
              <h2 className="h3-fluid" style={{ marginBottom: 12 }}>Saved Schemes ({data.saved_schemes.length})</h2>
              {data.saved_schemes.length === 0 ? (
                <p style={{ color: 'var(--color-text-muted)' }}>No saved schemes yet. Visit <Link to="/schemes">Schemes</Link> to save ones relevant to you.</p>
              ) : (
                <div className="grid-auto">
                  {data.saved_schemes.map((s) => (
                    <div key={s.id} className="card-surface">
                      <strong>{s.names[language] || s.names.en}</strong>
                      <p style={{ fontSize: '0.88rem', margin: '6px 0 0' }}>{s.benefits}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card-surface">
              <h2 className="h3-fluid" style={{ marginBottom: 12 }}>Recommended Schemes</h2>
              <div className="grid-auto">
                {data.recommended_schemes.map((s) => (
                  <div key={s.id} className="card-surface">
                    <strong>{s.names[language] || s.names.en}</strong>
                    <p style={{ fontSize: '0.88rem', margin: '6px 0 10px' }}>{s.summary}</p>
                    <Link to="/eligibility" className="btn btn-secondary">Check Eligibility</Link>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
