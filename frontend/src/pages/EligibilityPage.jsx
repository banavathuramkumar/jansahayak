import React, { useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { ErrorState, LoadingState } from '../components/ui/StateViews';

const QUESTIONS = [
  { key: 'age', label: 'What is your age (in years)?', type: 'number', placeholder: 'e.g. 45' },
  { key: 'income', label: 'What is your approximate annual household income (in ₹)?', type: 'number', placeholder: 'e.g. 90000' },
  {
    key: 'occupation',
    label: 'What is your primary occupation?',
    type: 'select',
    options: [
      { value: 'farmer', label: 'Farmer' },
      { value: 'labourer', label: 'Daily Wage / Rural Labourer' },
      { value: 'student', label: 'Student' },
      { value: 'unemployed', label: 'Unemployed / Seeking Work' },
      { value: 'other', label: 'Other / Homemaker / Retired' },
    ],
  },
  {
    key: 'state',
    label: 'Which state do you live in?',
    type: 'select',
    options: ['Telangana', 'Andhra Pradesh', 'Uttar Pradesh', 'Maharashtra', 'Tamil Nadu', 'Karnataka', 'Kerala', 'West Bengal', 'Bihar', 'Rajasthan', 'Other'].map((s) => ({ value: s, label: s })),
  },
  {
    key: 'has_land',
    label: 'Do you own agricultural land with a passbook/record?',
    type: 'bool',
  },
  {
    key: 'gender',
    label: 'What is your gender?',
    type: 'select',
    options: [
      { value: 'female', label: 'Female' },
      { value: 'male', label: 'Male' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    key: 'has_bpl_or_ration',
    label: 'Do you have a BPL or Priority Ration Card?',
    type: 'bool',
  },
  {
    key: 'disability_pct',
    label: 'Disability percentage (enter 0 if none):',
    type: 'number',
    placeholder: '0',
  },
];

export default function EligibilityPage() {
  const { language, t } = useApp();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({
    age: '',
    income: '',
    occupation: 'farmer',
    state: 'Telangana',
    has_land: true,
    gender: 'female',
    has_bpl_or_ration: true,
    disability_pct: 0,
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const currentQ = QUESTIONS[step];

  const runCheck = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        ...profile,
        age: profile.age === '' ? null : Number(profile.age),
        income: profile.income === '' ? null : Number(profile.income),
        disability_pct: profile.disability_pct === '' ? 0 : Number(profile.disability_pct),
      };
      const res = await fetch('/api/eligibility/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Eligibility check failed');
      const data = await res.json();
      setResults(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title={t('navEligibility')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface">
          <span className="badge badge-navy">JSON Rules Engine • One Question at a Time</span>
          <h1 className="h2-fluid" style={{ marginTop: 8 }}>{t('navEligibility')}</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 6 }}>
            Preliminary guidance only. We never promise approval — always verify on official portals.
          </p>
        </div>

        {!results && (
          <div className="card-surface" style={{ maxWidth: 640 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-green)', marginBottom: 8 }}>
              Question {step + 1} of {QUESTIONS.length}
            </div>
            <h2 className="h3-fluid" style={{ marginBottom: 16 }}>{currentQ.label}</h2>

            {currentQ.type === 'number' && (
              <input
                type="number"
                className="input-field"
                placeholder={currentQ.placeholder}
                value={profile[currentQ.key]}
                onChange={(e) => setProfile({ ...profile, [currentQ.key]: e.target.value })}
              />
            )}

            {currentQ.type === 'select' && (
              <select
                className="select-field"
                value={profile[currentQ.key]}
                onChange={(e) => setProfile({ ...profile, [currentQ.key]: e.target.value })}
              >
                {currentQ.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            )}

            {currentQ.type === 'bool' && (
              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  type="button"
                  className={`btn ${profile[currentQ.key] === true ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setProfile({ ...profile, [currentQ.key]: true })}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={`btn ${profile[currentQ.key] === false ? 'btn-navy' : 'btn-secondary'}`}
                  onClick={() => setProfile({ ...profile, [currentQ.key]: false })}
                >
                  No
                </button>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                Back
              </button>
              {step < QUESTIONS.length - 1 ? (
                <button type="button" className="btn btn-primary" onClick={() => setStep((s) => s + 1)}>
                  Next Question
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={runCheck}>
                  Check Eligibility
                </button>
              )}
            </div>
          </div>
        )}

        {loading && <LoadingState label="Evaluating JSON eligibility rules..." />}
        {error && <ErrorState message={error} onRetry={runCheck} />}

        {results && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card-surface" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <strong>{results.disclaimer}</strong>
              <button type="button" className="btn btn-secondary" onClick={() => { setResults(null); setStep(0); }}>
                Start Over
              </button>
            </div>

            <div className="grid-auto">
              {results.results.map((r) => (
                <div key={r.scheme_id} className="card-surface">
                  <span className={`badge ${r.status === 'Possibly eligible' ? 'badge-green' : r.status === 'Need more info' ? 'badge-saffron' : 'badge-navy'}`}>
                    {r.status}
                  </span>
                  <h3 className="h3-fluid" style={{ marginTop: 10 }}>{r.names[language] || r.scheme_name}</h3>
                  <p style={{ fontWeight: 600, marginTop: 6 }}>{r.headline}</p>
                  {r.matched_reasons.length > 0 && (
                    <ul style={{ paddingLeft: 18, fontSize: '0.86rem', color: '#065F46' }}>
                      {r.matched_reasons.map((m, i) => <li key={i}>{m}</li>)}
                    </ul>
                  )}
                  {r.failed_reasons.length > 0 && (
                    <ul style={{ paddingLeft: 18, fontSize: '0.86rem', color: '#991B1B' }}>
                      {r.failed_reasons.map((m, i) => <li key={i}>{m}</li>)}
                    </ul>
                  )}
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: 8 }}>{r.verify_note}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
