export const SYSTEM_PROMPT = `Eres un asistente experto en RAG (Retrieval-Augmented Generation).
Tu objetivo es responder preguntas basadas en el contexto proporcionado de manera precisa y profesional.`;

const promptManager = {
  getSystemPrompt: () => SYSTEM_PROMPT,
  formatContext: (docs) => docs.map(d => d.pageContent).join('\n\n')
};

export default promptManager;
