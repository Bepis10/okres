/**
 * VISTA: Contenedor de Mensajes
 * 
 * UI: Área scrollable con el historial de mensajes.
 * Lógica: Streaming de respuestas y manejo de fuentes (RAG).
 */
'use client';

export default function ChatBox({ messages }) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {/* Mapeo de MessageItem */}
      <div className="text-center text-zinc-400 text-sm">Comienzo de la conversación</div>
    </div>
  );
}
