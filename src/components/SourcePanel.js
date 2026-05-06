'use client';

export default function SourcePanel({ sources = [] }) {
  return (
    <div className="w-80 border-l dark:border-zinc-800 p-4 bg-zinc-50 dark:bg-zinc-950 overflow-y-auto">
      <h3 className="text-sm font-semibold mb-4 text-zinc-500 uppercase tracking-wider">Fuentes Sugeridas</h3>
      {sources.length === 0 ? (
        <p className="text-sm text-zinc-400 italic">No hay fuentes disponibles para esta consulta.</p>
      ) : (
        <ul className="space-y-3">
          {sources.map((src, i) => (
            <li key={i} className="p-2 bg-white dark:bg-zinc-900 rounded border dark:border-zinc-800 shadow-sm">
              <p className="text-xs font-medium text-blue-500 truncate">{src.title}</p>
              <p className="text-[10px] text-zinc-500 mt-1 line-clamp-2">{src.snippet}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
