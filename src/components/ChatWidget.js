'use client';

import { useState, useRef, useEffect } from 'react';

const suggestedChips = [
  '📋 Programa de la materia',
  '📅 ¿Cuándo es la próxima clase?',
  '⚖️ Ley 26.388',
  '🌐 Convenio de Budapest',
  '📝 Trabajo práctico',
  '🔒 Art. 128 C. Penal',
];

function renderText(text) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeConv, setActiveConv] = useState('Asistente UNSO');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text) => {
    const msg = (text || input).replace(/^[\p{Emoji}\s]+/u, '').trim();
    if (!msg || isTyping) return;
    setInput('');
    setActiveConv(msg.length > 30 ? msg.slice(0, 30) + '…' : msg);
    setMessages(prev => [...prev, { role: 'user', content: msg }]);
    setIsTyping(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response, sources: data.sources }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Hubo un error. Intentá de nuevo.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Ventana de chat */}
      {open && (
        <div style={{
          position: 'fixed', bottom: 90, right: 24, width: 380, height: 580,
          borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.22)',
          display: 'flex', flexDirection: 'column', zIndex: 9999,
          fontFamily: 'Inter, sans-serif', background: '#f7f8fa',
          animation: 'slideUp .25s ease',
        }}>

          {/* Header */}
          <div style={{ background: '#1a3a5c', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🎓</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#ffffff' }}>Asistente UNSO</div>
                <div style={{ fontSize: 10, color: '#b8d9f0', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: isTyping ? '#d97706' : '#16a34a' }} />
                  {isTyping ? 'Procesando...' : 'En línea'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                onClick={() => { setMessages([]); setActiveConv('Asistente UNSO'); }}
                style={{ background: 'rgba(255,255,255,0.10)', border: 'none', borderRadius: 6, width: 28, height: 28, color: '#b8d9f0', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                title="Nueva conversación"
              >↺</button>
              <button
                onClick={() => setOpen(false)}
                style={{ background: 'rgba(255,255,255,0.10)', border: 'none', borderRadius: 6, width: 28, height: 28, color: '#b8d9f0', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                title="Cerrar"
              >×</button>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Welcome */}
            {messages.length === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 8px 8px' }}>
                <p style={{ fontSize: 13, color: '#4a5568', textAlign: 'center', lineHeight: 1.6, marginBottom: 16 }}>
                  Consultame sobre el cronograma, clases, material y tareas de <strong>Fundamentos de Cibercrimen</strong>.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
                  {suggestedChips.map((q, i) => (
                    <button key={i} onClick={() => sendMessage(q)}
                      style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #dde3ea', background: '#fff', color: '#0f1923', fontSize: 12.5, textAlign: 'left', cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'all .15s' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#1a3a5c'; e.currentTarget.style.background = '#e8f3fb'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#dde3ea'; e.currentTarget.style.background = '#fff'; }}
                    >{q}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Bubbles */}
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: m.role === 'user' ? 10 : 13, fontWeight: 600, marginTop: 14, background: m.role === 'user' ? '#1e5a8e' : '#1a3a5c', color: m.role === 'user' ? '#fff' : '#b8d9f0' }}>
                  {m.role === 'user' ? 'Vos' : '🎓'}
                </div>
                <div style={{ maxWidth: '80%', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ fontSize: 10, color: '#8a96a3', fontWeight: 500, textAlign: m.role === 'user' ? 'right' : 'left' }}>
                    {m.role === 'user' ? 'Vos' : 'Asistente UNSO'}
                  </div>
                  <div style={{ padding: '9px 12px', fontSize: 13, lineHeight: 1.6, borderRadius: m.role === 'user' ? '12px 4px 12px 12px' : '4px 12px 12px 12px', background: m.role === 'user' ? '#1a3a5c' : '#fff', color: m.role === 'user' ? '#e8f0f8' : '#0f1923', border: m.role === 'user' ? 'none' : '1px solid #dde3ea', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', whiteSpace: 'pre-wrap' }}>
                    {renderText(m.content)}
                  </div>
                  {m.sources && m.sources.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 2 }}>
                      {m.sources.map((src, j) => (
                        <div key={j} style={{ padding: '3px 7px', borderRadius: 5, fontSize: 10.5, fontWeight: 500, background: '#dbeafe', color: '#1e5a8e', border: '1px solid #1e5a8e33' }}>
                          📄 {src}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing */}
            {isTyping && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, marginTop: 14, background: '#1a3a5c', color: '#b8d9f0' }}>🎓</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ fontSize: 10, color: '#8a96a3', fontWeight: 500 }}>Asistente UNSO</div>
                  <div style={{ padding: '10px 14px', borderRadius: '4px 12px 12px 12px', background: '#fff', border: '1px solid #dde3ea', display: 'flex', gap: 4, alignItems: 'center' }}>
                    {[0, 1, 2].map(j => (
                      <div key={j} style={{ width: 6, height: 6, borderRadius: '50%', background: '#8a96a3', animation: `bounce 1.2s ease-in-out ${j * 0.2}s infinite` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <div style={{ padding: '10px 12px 12px', borderTop: '1px solid #dde3ea', background: '#fff', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1.5px solid #c5cfd9', borderRadius: 10, padding: '7px 8px 7px 12px', background: '#fafbfc' }}>
              <input
                style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 13, color: '#0f1923', fontFamily: 'Inter, sans-serif', outline: 'none' }}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Escribí tu consulta..."
                disabled={isTyping}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isTyping}
                style={{ width: 30, height: 30, borderRadius: 8, background: input.trim() && !isTyping ? '#1a3a5c' : '#c5cfd9', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed', fontSize: 13, flexShrink: 0 }}
              >➤</button>
            </div>
            <p style={{ fontSize: 10, color: '#8a96a3', textAlign: 'center', marginTop: 6 }}>
              Verificá información crítica con la Secretaría Académica.
            </p>
          </div>
        </div>
      )}

      {/* Botón flotante */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed', bottom: 24, right: 24,
          width: 56, height: 56, borderRadius: '50%',
          background: '#1a3a5c', border: 'none', color: '#fff',
          fontSize: 24, cursor: 'pointer', zIndex: 9999,
          boxShadow: '0 4px 20px rgba(26,58,92,0.40)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'transform .2s, background .2s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        title="Abrir asistente UNSO"
      >
        {open ? '×' : '🎓'}
      </button>

      <style>{`
        @keyframes bounce { 0%,60%,100%{transform:translateY(0);opacity:.5} 30%{transform:translateY(-5px);opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </>
  );
}