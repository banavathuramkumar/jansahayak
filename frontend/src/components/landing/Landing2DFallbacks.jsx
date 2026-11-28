import React from 'react';
import { IconMic, IconGlobe, IconShield } from '../ui/Icons';

export function HeroOrb2DFallback({ amplitude = 0 }) {
  const scale = 1 + Math.min(0.25, amplitude * 0.35);
  return (
    <div
      style={{
        width: 240,
        height: 240,
        margin: '0 auto',
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 35%, #1BA80D, #0B1F3A 75%)',
        boxShadow: '0 0 60px rgba(19, 136, 8, 0.45), 0 0 24px rgba(255, 153, 51, 0.3)',
        display: 'grid',
        placeItems: 'center',
        transform: `scale(${scale})`,
        transition: 'transform 0.12s ease-out',
        border: '3px solid rgba(255, 153, 51, 0.7)',
        color: '#fff',
      }}
      aria-hidden="true"
    >
      <IconMic size={56} />
    </div>
  );
}

export function LanguageGlobe2DFallback() {
  return (
    <div
      style={{
        width: 200,
        height: 200,
        margin: '0 auto',
        borderRadius: '50%',
        background: 'radial-gradient(circle at 30% 30%, rgba(19,136,8,0.22), rgba(11,31,58,0.08))',
        border: '2px dashed var(--color-green)',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--color-navy)',
      }}
      aria-hidden="true"
    >
      <IconGlobe size={64} />
    </div>
  );
}

export function TrustShield2DFallback() {
  return (
    <div
      style={{
        width: 160,
        height: 160,
        margin: '0 auto',
        borderRadius: 28,
        background: 'linear-gradient(135deg, #0B1F3A, #138808)',
        display: 'grid',
        placeItems: 'center',
        color: '#fff',
        boxShadow: 'var(--shadow-lg)',
      }}
      aria-hidden="true"
    >
      <IconShield size={64} />
    </div>
  );
}
