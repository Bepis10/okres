/**
 * VISTA: Item de Mensaje
 * 
 * UI: Burbuja de chat diferenciada entre Usuario y AI.
 * Estilo: Usar Markdown para respuestas de la IA.
 */
export default function MessageItem({ role, content }) {
  const isAi = role === 'ai';
  return (
    <div className={`flex ${isAi ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[80%] p-3 rounded-lg ${isAi ? 'bg-zinc-100' : 'bg-blue-600 text-white'}`}>
        {content}
      </div>
    </div>
  );
}
