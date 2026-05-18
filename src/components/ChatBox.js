'use client';

import { useState, useRef, useEffect } from 'react';

const suggestedQuestions = [
  '📅 ¿Cuándo es la próxima clase?',
  '🖥️ ¿La clase es virtual o presencial?',
  '📝 ¿Qué hay pendiente de entregar?',
  '⚖️ ¿Qué cubre la Ley 26.388?',
  '🌐 ¿Qué es el Convenio de Budapest?',
  '📋 ¿Cuál es el programa de la materia?',
];

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text) => {
    const msg = text || input;
    if (!msg.trim()) return;

    const userMsg = { role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Hubo un error al procesar tu consulta. Intentá de nuevo.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f7f8fa' }}>

      {/* Topbar */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border-light)', background: '#fff', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#16a34a', flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
            Fundamentos de Cibercrimen
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            {isTyping ? 'Procesando consulta...' : 'Listo para responder'}
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Welcome screen */}
        {!hasMessages && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', gap: 0 }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--unso-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, fontSize: 24 }}>
              🎓
            </div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, textAlign: 'center' }}>
              Asistente Académico UNSO
            </h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', textAlign: 'center', maxWidth: 400, lineHeight: 1.6, marginBottom: 28 }}>
              Consultame sobre el cronograma, clases, material y tareas de <strong>Fundamentos de Cibercrimen</strong>.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, width: '100%', maxWidth: 520 }}>
              {suggestedQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(q.replace(/^[\p{Emoji}\s]+/u, '').trim())}
                  style={{ padding: '10px 13px', borderRadius: 10, border: '1px solid var(--border-light)', background: '#fff', color: 'var(--text-primary)', fontSize: 12.5, lineHeight: 1.45, textAlign: 'left', cursor: 'pointer', transition: 'all .15s', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', fontFamily: 'Inter, sans-serif' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--unso-blue-light)'; e.currentTarget.style.background = 'var(--unso-sky-pale)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.background = '#fff'; }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: m.role === 'user' ? 11 : 14, fontWeight: 600, marginTop: 18, background: m.role === 'user' ? 'var(--unso-blue)' : 'var(--unso-navy)', color: m.role === 'user' ? '#fff' : 'var(--unso-sky)' }}>
              {m.role === 'user' ? 'Vos' : '🎓'}
            </div>
            <div style={{ maxWidth: '76%', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, textAlign: m.role === 'user' ? 'right' : 'left' }}>
                {m.role === 'user' ? 'Vos' : 'Asistente UNSO'}
              </div>
              <div style={{ padding: '10px 14px', borderRadius: m.role === 'user' ? '13px 4px 13px 13px' : '4px 13px 13px 13px', fontSize: 13.5, lineHeight: 1.6, background: m.role === 'user' ? 'var(--unso-navy)' : '#fff', color: m.role === 'user' ? '#e8f0f8' : 'var(--text-primary)', border: m.role === 'user' ? 'none' : '1px solid var(--border-light)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                {m.content}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, marginTop: 18, background: 'var(--unso-navy)', color: 'var(--unso-sky)' }}>🎓</div>
            <div style={{ maxWidth: '76%', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>Asistente UNSO</div>
              <div style={{ padding: '12px 16px', borderRadius: '4px 13px 13px 13px', background: '#fff', border: '1px solid var(--border-light)', display: 'flex', gap: 4, alignItems: 'center' }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--text-muted)', animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input area */}
      <div style={{ padding: '12px 16px 14px', borderTop: '1px solid var(--border-light)', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1.5px solid var(--border-mid)', borderRadius: 10, padding: '7px 9px 7px 12px', background: '#fafbfc', transition: 'border-color .15s' }}
          onFocus={e => e.currentTarget.style.borderColor = 'var(--unso-navy)'}
          onBlur={e => e.currentTarget.style.borderColor = 'var(--border-mid)'}
        >
          <input
            style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 13.5, color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif', outline: 'none' }}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Consultá sobre clases, fechas, material o leyes..."
          />
          <button
            onClick={() => sendMessage()}
            style={{ width: 32, height: 32, borderRadius: 8, background: input.trim() ? 'var(--unso-navy)' : 'var(--border-mid)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'not-allowed', fontSize: 14, flexShrink: 0, transition: 'background .15s', fontFamily: 'Inter, sans-serif' }}
          >
            ➤
          </button>
        </div>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 7 }}>
          Las respuestas se basan en el material oficial de la cátedra.
        </p>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: .5; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
