'use client';

const conversations = [
  { id: 1, label: 'Hoy', items: ['¿Cuándo es la próxima clase?', 'Ley 26.388 — resumen'] },
  { id: 2, label: 'Ayer', items: ['Convenio de Budapest', 'Fechas de entrega TP'] },
  { id: 3, label: 'Esta semana', items: ['Art. 128 Código Penal', 'Programa de la materia'] },
];

export default function Sidebar({ activeItem, onSelect, onNew, user }) {
  return (
    <div style={{ width: 240, minWidth: 240, background: '#1a3a5c', display: 'flex', flexDirection: 'column', color: '#e8f0f8', height: '100%' , colorScheme: 'light' }}>

      {/* Header */}
      <div style={{ padding: '18px 14px 14px', borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0 }}>🎓</div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', color: '#b8d9f0', textTransform: 'uppercase' }}>UNSO</div>
            <div style={{ fontSize: 12, fontWeight: 500, color: '#e8f0f8', lineHeight: 1.2 }}>Asistente Académico</div>
          </div>
        </div>
        <button
          onClick={onNew}
          style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.18)', background: 'transparent', color: '#e8f0f8', fontSize: 13, fontFamily: 'Inter, sans-serif', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          ＋ Nueva consulta
        </button>
      </div>

      {/* History */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
        {conversations.map(group => (
          <div key={group.id}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.08em', color: '#7a9bbf', textTransform: 'uppercase', padding: '10px 10px 4px' }}>{group.label}</div>
            {group.items.map((item, i) => (
              <button
                key={i}
                onClick={() => onSelect && onSelect(item)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 6, border: 'none', background: activeItem === item ? 'rgba(255,255,255,0.14)' : 'transparent', color: activeItem === item ? '#e8f0f8' : '#9ab3cc', fontSize: 12.5, cursor: 'pointer', textAlign: 'left', fontFamily: 'Inter, sans-serif', marginBottom: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                onMouseEnter={e => { if (activeItem !== item) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
                onMouseLeave={e => { if (activeItem !== item) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', flexShrink: 0, opacity: activeItem === item ? 1 : 0.5 }} />
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* User footer */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.10)', padding: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.06)' }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#1e5a8e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, color: '#fff', flexShrink: 0 }}>
            {user?.initials || 'U'}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: '#e8f0f8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'Usuario'}</div>
            <div style={{ fontSize: 10, color: '#7a9bbf' }}>{user?.career || 'Ciberseguridad'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
