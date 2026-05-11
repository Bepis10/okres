/**
 * VISTA: Diálogo de Nuevo Chat
 * 
 * UI: Modal o Popover para seleccionar la materia (ej. Ciberseguridad, Redes, etc.)
 * Lógica: Llamar a chatController.createChat.
 */
'use client';

export default function NewChatDialog() {
  return (
    <div className="p-4 border rounded bg-blue-50">
      <p className="font-semibold">¿Qué materia quieres estudiar hoy?</p>
      {/* Selector de materias */}
    </div>
  );
}
