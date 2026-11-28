import React from 'react';
import { IconAlert, IconSearch } from './Icons';

export function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="card-surface" role="status" aria-live="polite" style={{ textAlign: 'center', padding: '40px 24px' }}>
      <div
        style={{
          width: 36,
          height: 36,
          margin: '0 auto 12px',
          borderRadius: '50%',
          border: '3px solid var(--color-neutral-200)',
          borderTopColor: 'var(--color-green)',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <p style={{ margin: 0, fontWeight: 600, color: 'var(--color-text-muted)' }}>{label}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="card-surface" role="alert" style={{ borderColor: '#FCA5A5', background: '#FEF2F2', textAlign: 'center', padding: '32px 24px' }}>
      <div style={{ color: 'var(--color-danger)', marginBottom: 8 }}>
        <IconAlert size={28} />
      </div>
      <h3 className="h3-fluid" style={{ color: 'var(--color-danger)', marginBottom: 8 }}>{title}</h3>
      {message && <p style={{ margin: '0 0 16px', color: '#7F1D1D' }}>{message}</p>}
      {onRetry && (
        <button type="button" className="btn btn-navy" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'No results found', message, action }) {
  return (
    <div className="card-surface" style={{ textAlign: 'center', padding: '40px 24px' }}>
      <div style={{ color: 'var(--color-text-muted)', marginBottom: 8 }}>
        <IconSearch size={28} />
      </div>
      <h3 className="h3-fluid" style={{ marginBottom: 8 }}>{title}</h3>
      {message && <p style={{ margin: '0 0 16px', color: 'var(--color-text-muted)' }}>{message}</p>}
      {action}
    </div>
  );
}
