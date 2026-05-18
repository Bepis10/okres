'use client';

import { useState, useRef, useEffect } from 'react';

const suggestedChips = [
  '📋 Programa de la materia',
  '📅 Próxima clase',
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

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeConv, setActiveConv] = useState('Nueva consulta');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text) => {
    const msg = (text || input).replace(/^[\p{Emoji}\s]+/u, '').trim();
    if (!msg || isTyping) return;
    setInput('');
    setActiveConv(msg.length > 35 ? msg.slice(0, 35) + '…' : msg);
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
      setMessages(prev => [...prev, { role: 'assistant', content: 'Hubo un error al procesar tu consulta. Intentá de nuevo.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f7f8fa' }}>

      {/* Topbar */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid #dde3ea', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 52, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: isTyping ? '#d97706' : '#16a34a', flexShrink: 0, transition: 'background .3s' }} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#0f1923' }}>{activeConv}</div>
            <div style={{ fontSize: 11, color: '#8a96a3' }}>{isTyping ? 'Procesando consulta...' : 'Listo para responder'}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['↓', 'i'].map((icon, i) => (
            <button key={i} style={{ width: 30, height: 30, borderRadius: 6, border: '1px solid #dde3ea', background: 'transparent', color: '#8a96a3', cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#e8f3fb'; e.currentTarget.style.color = '#1e5a8e'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#8a96a3'; }}
            >{icon}</button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>

        {/* Welcome */}
        {!hasMessages && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: '#1a3a5c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, marginBottom: 18 }}>🎓</div>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#0f1923', marginBottom: 8, textAlign: 'center' }}>Asistente Académico UNSO</h1>
            <p style={{ fontSize: 13.5, color: '#4a5568', textAlign: 'center', maxWidth: 400, lineHeight: 1.6, marginBottom: 28 }}>
              Consultame sobre el cronograma, clases, material y tareas de <strong>Fundamentos de Cibercrimen</strong>.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, width: '100%', maxWidth: 520 }}>
              {suggestedChips.map((q, i) => (
                <button key={i} onClick={() => sendMessage(q)}
                  style={{ padding: '10px 13px', borderRadius: 10, border: '1px solid #dde3ea', background: '#fff', color: '#0f1923', fontSize: 12.5, lineHeight: 1.45, textAlign: 'left', cursor: 'pointer', fontFamily: 'Inter, sans-serif', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#3b82c4'; e.currentTarget.style.background = '#e8f3fb'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#dde3ea'; e.currentTarget.style.background = '#fff'; }}
                >{q}</button>
              ))}
            </div>
          </div>
        )}

        {/* Bubbles */}
        {messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: m.role === 'user' ? 11 : 15, fontWeight: 600, marginTop: 17, background: m.role === 'user' ? '#1e5a8e' : '#1a3a5c', color: m.role === 'user' ? '#fff' : '#b8d9f0' }}>
              {m.role === 'user' ? 'Vos' : '🎓'}
            </div>
            <div style={{ maxWidth: '75%', display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ fontSize: 11, color: '#8a96a3', fontWeight: 500, textAlign: m.role === 'user' ? 'right' : 'left' }}>
                {m.role === 'user' ? 'Vos' : 'Asistente UNSO'}
              </div>
              <div style={{ padding: '10px 14px', fontSize: 13.5, lineHeight: 1.6, borderRadius: m.role === 'user' ? '14px 4px 14px 14px' : '4px 14px 14px 14px', background: m.role === 'user' ? '#1a3a5c' : '#fff', color: m.role === 'user' ? '#e8f0f8' : '#0f1923', border: m.role === 'user' ? 'none' : '1px solid #dde3ea', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', whiteSpace: 'pre-wrap' }}>
                {renderText(m.content)}
              </div>
              {/* Sources */}
              {m.sources && m.sources.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                  {m.sources.map((src, j) => (
                    <div key={j} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 8px', borderRadius: 5, fontSize: 11, fontWeight: 500, background: '#dbeafe', color: '#1e5a8e', border: '1px solid #1e5a8e33' }}>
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
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, marginTop: 17, background: '#1a3a5c', color: '#b8d9f0' }}>🎓</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ fontSize: 11, color: '#8a96a3', fontWeight: 500 }}>Asistente UNSO</div>
              <div style={{ padding: '12px 16px', borderRadius: '4px 14px 14px 14px', background: '#fff', border: '1px solid #dde3ea', display: 'flex', gap: 4, alignItems: 'center' }}>
                {[0, 1, 2].map(j => (
                  <div key={j} style={{ width: 7, height: 7, borderRadius: '50%', background: '#8a96a3', animation: `bounce 1.2s ease-in-out ${j * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '12px 18px 14px', borderTop: '1px solid #dde3ea', background: '#fff', flexShrink: 0, borderRadius: '0 0 14px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1.5px solid #c5cfd9', borderRadius: 10, padding: '8px 10px 8px 12px', background: '#fafbfc' }}>
          <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#8a96a3', fontSize: 15, padding: 4, display: 'flex' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1e5a8e'}
            onMouseLeave={e => e.currentTarget.style.color = '#8a96a3'}
          >📎</button>
          <input
            style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 13.5, color: '#0f1923', fontFamily: 'Inter, sans-serif', outline: 'none' }}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Escribí tu consulta académica..."
            disabled={isTyping}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || isTyping}
            style={{ width: 32, height: 32, borderRadius: 8, background: input.trim() && !isTyping ? '#1a3a5c' : '#c5cfd9', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed', fontSize: 14, flexShrink: 0 }}
          >➤</button>
        </div>
        <p style={{ fontSize: 11, color: '#8a96a3', textAlign: 'center', marginTop: 7 }}>
          El asistente puede cometer errores. Verificá información crítica con la Secretaría Académica.
        </p>
      </div>

      <style>{`@keyframes bounce { 0%,60%,100%{transform:translateY(0);opacity:.5} 30%{transform:translateY(-5px);opacity:1} }`}</style>
    </div>
  );
}
