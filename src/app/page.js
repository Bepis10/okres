import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: '#f2f4f7', fontFamily: 'Inter, sans-serif' }}>
      {/* El asistente flota sobre cualquier página */}
      <ChatWidget />
    </main>
  );
}