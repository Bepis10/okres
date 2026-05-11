/**
 * VISTA: /chat/[id]
 * 
 * TODO:
 * 1. Cargar el historial de mensajes desde la DB (chatModel.js).
 * 2. Integrar ChatBox con soporte para streaming de IA.
 */
export default function ChatDetailPage({ params }) {
  const { id } = params;
  return (
    <div className="flex h-screen flex-col">
      <header className="p-4 border-b">
        <h2 className="font-semibold">Sesión de Chat: {id}</h2>
      </header>
      <main className="flex-1 overflow-hidden">
        {/* <ChatBox chatId={id} /> */}
        <p className="p-8">Contenedor de Chat para el ID: {id}</p>
      </main>
    </div>
  );
}
