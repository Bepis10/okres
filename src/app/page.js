import ChatBox from '@/components/ChatBox';
import SourcePanel from '@/components/SourcePanel';

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row h-screen bg-zinc-50 dark:bg-black font-sans">
      {/* Sidebar / Logo Area could go here */}
      
      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-hidden">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">PPS RAG Assistant</h1>
          <p className="text-sm text-zinc-500">Consulta inteligente sobre el repositorio</p>
        </header>
        
        <div className="flex-1 flex gap-4 overflow-hidden">
          {/* Chat Interface */}
          <div className="flex-1 flex flex-col min-w-0">
            <ChatBox />
          </div>
          
          {/* Sources Panel (Visible on Desktop) */}
          <div className="hidden lg:block">
            <SourcePanel />
          </div>
        </div>
      </main>
    </div>
  );
}
