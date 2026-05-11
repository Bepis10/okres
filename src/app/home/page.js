/**
 * VISTA: /home (Dashboard Principal)
 * 
 * TODO:
 * 1. Implementar SidebarHistory y NewChatDialog.
 * 2. Mostrar estadísticas básicas de uso o últimos chats.
 */
export default function HomePage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Bienvenido al Asistente RAG</h1>
      <p className="mt-4 text-zinc-600">Selecciona una materia para comenzar.</p>
    </div>
  );
}
