/**
 * VISTA: Historial de Chats (Sidebar)
 * 
 * UI: Lista de chats previos con títulos y fechas.
 * Funcionalidad: Navegar a /chat/[id].
 */
'use client';

export default function SidebarHistory() {
  return (
    <div className="w-64 bg-zinc-100 h-full p-4">
      <h3 className="font-bold mb-4">Tus Conversaciones</h3>
      <ul className="space-y-2">
        <li className="p-2 hover:bg-zinc-200 rounded cursor-pointer">Chat de ejemplo...</li>
      </ul>
    </div>
  );
}
