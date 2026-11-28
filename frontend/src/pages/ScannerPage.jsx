import React, { useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';
import { ErrorState, LoadingState } from '../components/ui/StateViews';
import { IconShield, IconDocument } from '../components/ui/Icons';

export default function ScannerPage() {
  const { language, t } = useApp();
  const [consentOpen, setConsentOpen] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [docType, setDocType] = useState('aadhaar');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const runScan = async (confirmedConsent) => {
    if (!confirmedConsent) {
      setConsentOpen(true);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('consent_given', 'true');
      form.append('doc_type', docType);
      form.append('language', language);
      if (file) form.append('file', file);

      const res = await fetch('/api/scanner/analyze', { method: 'POST', body: form });
      if (!res.ok) throw new Error('Scanner analysis failed');
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title={t('navScanner')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface">
          <span className="badge badge-demo">{t('demoBadge')}</span>
          <h1 className="h2-fluid" style={{ marginTop: 8 }}>{t('navScanner')}</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 6 }}>
            Upload an image or PDF (or test with a sample). We ask for explicit consent first, mask identifiers to the last 4 digits only, and explain the document in plain language.
          </p>
        </div>

        <div className="card-surface" style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label htmlFor="doc-type-select" style={{ fontWeight: 700 }}>Document Type</label>
          <select id="doc-type-select" className="select-field" value={docType} onChange={(e) => setDocType(e.target.value)}>
            <option value="aadhaar">Aadhaar Card</option>
            <option value="ration">Ration / Food Security Card</option>
            <option value="income">Income Certificate</option>
          </select>

          <label htmlFor="doc-file-input" style={{ fontWeight: 700 }}>Upload Image or PDF (Optional in Demo Mode)</label>
          <input
            id="doc-file-input"
            type="file"
            accept="image/*,.pdf"
            className="input-field"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />

          <button type="button" className="btn btn-primary" onClick={() => runScan(consentGiven)}>
            <IconDocument size={18} /> Analyze Document ({consentGiven ? 'Consent Given' : 'Requires Consent'})
          </button>
        </div>

        {consentOpen && (
          <div className="card-surface" role="dialog" aria-modal="true" aria-labelledby="consent-title" style={{ border: '2px solid var(--color-navy)', background: '#F8FAFC' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <IconShield size={22} style={{ color: 'var(--color-green)' }} />
              <h2 id="consent-title" className="h3-fluid">Consent Required Before Scanning</h2>
            </div>
            <p style={{ margin: '0 0 14px' }}>
              In Demo Mode, no document is sent to external cloud servers. Identifiers are masked to the last 4 digits only (e.g. XXXX-XXXX-4821). Do you consent to preview this document?
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setConsentGiven(true);
                  setConsentOpen(false);
                  runScan(true);
                }}
              >
                I Consent &amp; Continue
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setConsentOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {loading && <LoadingState label="Inspecting document safely..." />}
        {error && <ErrorState message={error} onRetry={() => runScan(consentGiven)} />}

        {result && (
          <div className="card-surface" style={{ borderColor: 'var(--color-green)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge-demo">{result.demo_label}</span>
              <span className="badge badge-green">Provider: {result.provider}</span>
            </div>
            <h2 className="h3-fluid" style={{ marginTop: 12 }}>{result.document_type} ({result.filename})</h2>
            <p style={{ marginTop: 8, fontWeight: 600 }}>{result.explanation}</p>

            <div style={{ background: 'var(--color-neutral)', padding: 14, borderRadius: 10, marginTop: 12 }}>
              <strong>Extracted Fields (Masked):</strong>
              <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                {Object.entries(result.extracted_fields).map(([k, v]) => (
                  <li key={k}><strong>{k}:</strong> {v}</li>
                ))}
              </ul>
            </div>

            {result.missing_fields?.length > 0 && (
              <div style={{ marginTop: 12, color: '#92400E', background: '#FEF3C7', padding: 12, borderRadius: 8 }}>
                <strong>Missing / Action Needed:</strong> {result.missing_fields.join('; ')}
              </div>
            )}
            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: 10 }}>{result.privacy_guarantee}</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
