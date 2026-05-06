import chatModel from '@/models/chatModel';
import langGraphAgent from '@/services/ai/langGraphAgent';
import { logger } from '@/utils/logger';

/**
 * Controlador de Chat
 * Orquesta la lógica entre el Modelo (DB) y los Servicios (IA)
 */
const chatController = {
  async handleMessage({ message, history }) {
    logger.info(`Processing message: ${message}`);
    
    // 1. Invocar Agente de IA (LangGraph)
    const aiResponse = await langGraphAgent.generateResponse(message, history);
    
    // 2. Guardar en BD vía Modelo
    await chatModel.saveMessage({
      role: 'user',
      content: message,
      timestamp: new Date()
    });
    
    await chatModel.saveMessage({
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date()
    });

    return {
      response: aiResponse,
      sources: [] // Aquí vendrían las fuentes del RAG
    };
  }
};

export default chatController;
