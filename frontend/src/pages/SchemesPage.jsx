import React, { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StateViews';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'farmer', label: 'Farmer' },
  { id: 'pension', label: 'Pension' },
  { id: 'women', label: 'Women' },
  { id: 'ration', label: 'Ration' },
  { id: 'health', label: 'Health' },
  { id: 'housing', label: 'Housing' },
  { id: 'employment', label: 'Employment' },
  { id: 'scholarship', label: 'Scholarship' },
  { id: 'disability', label: 'Disability' },
];

export default function SchemesPage() {
  const { language, t, announce } = useApp();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('all');
  const [savedIds, setSavedIds] = useState([]);

  const fetchSchemes = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (category !== 'all') params.set('category', category);
      const res = await fetch(`/api/schemes?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load schemes');
      const data = await res.json();
      setSchemes(data.schemes || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, [category]);

  const toggleSave = async (schemeId) => {
    const isSaved = savedIds.includes(schemeId);
    const method = isSaved ? 'DELETE' : 'POST';
    const url = isSaved ? `/api/dashboard/save-scheme/${schemeId}` : '/api/dashboard/save-scheme';
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: isSaved ? undefined : JSON.stringify({ scheme_id: schemeId }),
    });
    setSavedIds((prev) => (isSaved ? prev.filter((id) => id !== schemeId) : [...prev, schemeId]));
    announce(isSaved ? 'Scheme removed from saved list' : 'Scheme saved to dashboard');
  };

  return (
    <AppShell title={t('navSchemes')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface">
          <h1 className="h2-fluid">{t('navSchemes')}</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 6 }}>
            12 realistic central and state welfare schemes. Always verify final eligibility on the official portal.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchSchemes();
            }}
            style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}
          >
            <label htmlFor="scheme-search" className="sr-only">Search schemes</label>
            <input
              id="scheme-search"
              type="search"
              className="input-field"
              style={{ flex: 1, minWidth: 200 }}
              placeholder="Search by scheme name, benefit, or keyword..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`btn ${category === c.id ? 'btn-navy' : 'btn-secondary'}`}
                style={{ padding: '6px 14px', fontSize: '0.85rem' }}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {loading && <LoadingState label="Loading welfare schemes..." />}
        {error && <ErrorState message={error} onRetry={fetchSchemes} />}
        {!loading && !error && schemes.length === 0 && (
          <EmptyState
            title="No matching schemes"
            message="Try clearing your search filter or switching category to All."
            action={<button type="button" className="btn btn-navy" onClick={() => { setQ(''); setCategory('all'); }}>Reset Filters</button>}
          />
        )}

        <div className="grid-auto">
          {schemes.map((s) => (
            <article key={s.id} className="card-surface" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                <span className="badge badge-green">{s.category}</span>
                <span className="badge badge-navy">{s.level}</span>
              </div>
              <h2 className="h3-fluid">{s.names[language] || s.names.en}</h2>
              {language !== 'en' && <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>{s.names.en}</div>}
              <p style={{ margin: 0, fontSize: '0.94rem' }}>{s.summary}</p>
              <div style={{ background: 'var(--color-neutral)', padding: 10, borderRadius: 8, fontSize: '0.88rem' }}>
                <strong>Benefit:</strong> {s.benefits}
              </div>
              <div style={{ fontSize: '0.86rem' }}>
                <strong>Documents:</strong> {s.required_documents.join(', ')}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                Last verified: {s.last_verified} • {s.verify_note}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8, flexWrap: 'wrap' }}>
                <a href={s.official_link} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ flex: 1 }}>
                  Official Portal ↗
                </a>
                <button type="button" className="btn btn-primary" onClick={() => toggleSave(s.id)}>
                  {savedIds.includes(s.id) ? 'Saved ✓' : 'Save'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
