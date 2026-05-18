import ChatBox from '@/components/ChatBox';
import SourcePanel from '@/components/SourcePanel';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg-page)', fontFamily: 'Inter, sans-serif' }}>

      {/* Navbar institucional UNSO */}
      <nav style={{ background: 'var(--unso-navy)', padding: '0 24px', height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
            🎓
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#ffffff', letterSpacing: '0.02em' }}>
              UNSO — Universidad Nacional Raúl Scalabrini Ortiz
            </div>
            <div style={{ fontSize: 10, color: 'var(--unso-sky)', letterSpacing: '0.04em' }}>
              FUNDAMENTOS DE CIBERCRIMEN
            </div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-on-navy-dim)' }}>
          Campus Virtual
        </div>
      </nav>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Chat area */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          <ChatBox />
        </main>

        {/* Sources panel */}
        <aside style={{ width: 280, borderLeft: '1px solid var(--border-light)', background: '#ffffff', flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
          <SourcePanel />
        </aside>

      </div>
    </div>
  );
}
