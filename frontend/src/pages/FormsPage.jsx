import React, { useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';

const FIELD_HELP = {
  applicantName: 'Write your full name exactly as printed on your Aadhaar card.',
  aadhaarLast4: 'For safety, only note the last 4 digits here when preparing a draft.',
  annualIncome: 'Total yearly income of your household in Rupees (as on your Income Certificate).',
  bankIfsc: '11-character bank branch code printed on the first page of your bank passbook.',
  landOrRationId: 'Pattadar Passbook number (for farmers) or Ration Card number.',
};

export default function FormsPage() {
  const { t } = useApp();
  const [draft, setDraft] = useState({
    scheme: 'PM-KISAN Samman Nidhi',
    applicantName: '',
    aadhaarLast4: '',
    annualIncome: '',
    bankIfsc: '',
    landOrRationId: '',
  });
  const [activeHelp, setActiveHelp] = useState('applicantName');

  const missing = Object.entries(draft)
    .filter(([k, v]) => k !== 'scheme' && !String(v).trim())
    .map(([k]) => k);

  return (
    <AppShell title={t('navForms')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface no-print">
          <span className="badge badge-demo">{t('demoBadge')} • Printable Draft</span>
          <h1 className="h2-fluid" style={{ marginTop: 8 }}>{t('navForms')}</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 6 }}>
            Prepare an editable application draft with plain-language explanations for every field, then print it to carry to a Common Service Centre (CSC).
          </p>
        </div>

        <div className="grid-2">
          <div className="card-surface" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 className="h3-fluid">Editable Draft</h2>

            <label htmlFor="f-scheme">Target Scheme</label>
            <select id="f-scheme" className="select-field" value={draft.scheme} onChange={(e) => setDraft({ ...draft, scheme: e.target.value })}>
              <option>PM-KISAN Samman Nidhi</option>
              <option>Indira Gandhi National Old Age Pension (IGNOAPS)</option>
              <option>Ayushman Bharat PM-JAY</option>
              <option>NFSA Ration Card</option>
            </select>

            <label htmlFor="f-name">Applicant Name</label>
            <input id="f-name" className="input-field" value={draft.applicantName} onFocus={() => setActiveHelp('applicantName')} onChange={(e) => setDraft({ ...draft, applicantName: e.target.value })} placeholder="As on Aadhaar" />

            <label htmlFor="f-aadhaar">Aadhaar (Last 4 Digits Only)</label>
            <input id="f-aadhaar" maxLength={4} className="input-field" value={draft.aadhaarLast4} onFocus={() => setActiveHelp('aadhaarLast4')} onChange={(e) => setDraft({ ...draft, aadhaarLast4: e.target.value.replace(/\D/g, '') })} placeholder="e.g. 4821" />

            <label htmlFor="f-income">Annual Household Income (₹)</label>
            <input id="f-income" className="input-field" value={draft.annualIncome} onFocus={() => setActiveHelp('annualIncome')} onChange={(e) => setDraft({ ...draft, annualIncome: e.target.value })} placeholder="e.g. 95000" />

            <label htmlFor="f-ifsc">Bank IFSC Code</label>
            <input id="f-ifsc" className="input-field" value={draft.bankIfsc} onFocus={() => setActiveHelp('bankIfsc')} onChange={(e) => setDraft({ ...draft, bankIfsc: e.target.value.toUpperCase() })} placeholder="e.g. SBIN0001234" />

            <label htmlFor="f-doc">Land Passbook / Ration Card ID</label>
            <input id="f-doc" className="input-field" value={draft.landOrRationId} onFocus={() => setActiveHelp('landOrRationId')} onChange={(e) => setDraft({ ...draft, landOrRationId: e.target.value })} placeholder="Document reference" />

            <button type="button" className="btn btn-primary no-print" onClick={() => window.print()}>
              Print / Save Summary
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card-surface no-print" style={{ background: '#EFF6FF', borderColor: '#93C5FD' }}>
              <h2 className="h3-fluid">Field Explanation</h2>
              <p style={{ marginTop: 8 }}>{FIELD_HELP[activeHelp]}</p>
            </div>

            {missing.length > 0 && (
              <div className="card-surface no-print" style={{ background: '#FEF3C7', borderColor: '#F59E0B', color: '#92400E' }} role="alert">
                <strong>Missing Info Alert:</strong> Please fill {missing.join(', ')} before visiting your CSC.
              </div>
            )}

            <div className="card-surface">
              <h2 className="h3-fluid">Printable Summary</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>Independent assistive draft — not an official submission.</p>
              <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 16px', margin: 0 }}>
                <dt><strong>Scheme:</strong></dt><dd style={{ margin: 0 }}>{draft.scheme}</dd>
                <dt><strong>Name:</strong></dt><dd style={{ margin: 0 }}>{draft.applicantName || '—'}</dd>
                <dt><strong>Aadhaar:</strong></dt><dd style={{ margin: 0 }}>{draft.aadhaarLast4 ? `XXXX-XXXX-${draft.aadhaarLast4}` : '—'}</dd>
                <dt><strong>Income:</strong></dt><dd style={{ margin: 0 }}>{draft.annualIncome || '—'}</dd>
                <dt><strong>IFSC:</strong></dt><dd style={{ margin: 0 }}>{draft.bankIfsc || '—'}</dd>
                <dt><strong>Doc ID:</strong></dt><dd style={{ margin: 0 }}>{draft.landOrRationId || '—'}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
