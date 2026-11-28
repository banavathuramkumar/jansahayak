import React, { useState } from 'react';
import AppShell from '../components/layout/AppShell';
import { useApp } from '../context/AppContext';

export default function WhatsappPage() {
  const { t } = useApp();
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'SIMULATED DEMO: Welcome to JANSAHAYAK WhatsApp! Send text, a sample voice note, or an image query.' },
  ]);
  const [text, setText] = useState('');

  const sendSim = async (payload) => {
    setMessages((prev) => [...prev, { from: 'user', text: payload.label || payload.text }]);
    const res = await fetch('/api/whatsapp/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setMessages((prev) => [...prev, { from: 'bot', text: data.reply, note: data.note }]);
  };

  return (
    <AppShell title={t('navWhatsapp')}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card-surface">
          <span className="badge badge-demo">{t('demoBadge')} • Meta Webhook Ready</span>
          <h1 className="h2-fluid" style={{ marginTop: 8 }}>WhatsApp Assistant Simulator</h1>
          <p style={{ color: 'var(--color-text-muted)', marginTop: 6 }}>
            Works locally without API keys. Real WhatsApp Cloud API sending activates only when <code>WHATSAPP_ACCESS_TOKEN</code> and <code>WHATSAPP_PHONE_NUMBER_ID</code> are set.
          </p>
        </div>

        <div className="card-surface" style={{ maxWidth: 680, background: '#E5DDD5' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 240, marginBottom: 14 }}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                  background: m.from === 'user' ? '#DCF8C6' : '#FFFFFF',
                  padding: '10px 14px',
                  borderRadius: 12,
                  maxWidth: '85%',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>{m.text}</div>
                {m.note && <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{m.note}</div>}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!text.trim()) return;
              sendSim({ type: 'text', text });
              setText('');
            }}
            style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
          >
            <label htmlFor="wa-input" className="sr-only">WhatsApp message</label>
            <input
              id="wa-input"
              className="input-field"
              style={{ flex: 1, minWidth: 180 }}
              placeholder="Type a WhatsApp message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Send</button>
          </form>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => sendSim({ type: 'audio', text: 'kisan yojana documents', label: '[Simulated Voice Note: "kisan yojana documents"]' })}>
              Simulate Voice Note
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => sendSim({ type: 'image', text: '', label: '[Simulated Document Photo]' })}>
              Simulate Image Message
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
