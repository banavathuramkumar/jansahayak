import React, { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { ErrorState, LoadingState } from '../components/ui/StateViews';

export default function TrackerPage() {
  const { t } = useApp();
  const [apps, setApps] = useState([]);
  const [demoLabel, setDemoLabel] = useState('SIMULATED, not connected to any official portal');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = () => {
    setLoading(true);
    setError(null);
    fetch('/api/applications')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Failed to load tracker'))))
      .then((d) => {
        setApps(d.applications || []);
        if (d.demo_label) setDemoLabel(d.demo_label);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  return (
    <AppShell title={t('navTracker')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface">
          <span className="badge badge-demo">{demoLabel}</span>
          <h1 className="h2-fluid" style={{ marginTop: 8 }}>{t('navTracker')}</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 6 }}>
            Sample simulated applications showing how JANSAHAYAK translates confusing portal statuses and rejection reasons into plain language.
          </p>
        </div>

        {loading && <LoadingState label="Loading simulated applications..." />}
        {error && <ErrorState message={error} onRetry={load} />}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {apps.map((a) => (
            <div key={a.tracking_id} className="card-surface">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <strong>{a.scheme_name}</strong>
                <span className={`badge ${a.status.includes('Approved') ? 'badge-green' : a.status.includes('Action') ? 'badge-saffron' : 'badge-navy'}`}>
                  {a.status}
                </span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                ID: {a.tracking_id} • Applicant: {a.applicant_name} • State: {a.state} • Submitted: {a.submitted_at}
              </div>
              <p style={{ marginTop: 10 }}>{a.plain_explanation}</p>
              {a.rejection_reason && (
                <div style={{ background: '#FEF2F2', color: '#991B1B', padding: 10, borderRadius: 8, marginBottom: 8 }}>
                  <strong>Rejection / Hold Reason:</strong> {a.rejection_reason}
                </div>
              )}
              <div style={{ background: '#F0FDF4', color: '#065F46', padding: 10, borderRadius: 8 }}>
                <strong>Recommended Next Step:</strong> {a.next_step}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
