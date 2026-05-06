import { db } from './db';
import { messages } from './schema';

/**
 * Modelo de Chat
 * Aísla las consultas de base de datos de la lógica de negocio
 */
const chatModel = {
  async saveMessage(data) {
    return await db.insert(messages).values(data).returning();
  },

  async getHistory() {
    return await db.select().from(messages).orderBy(messages.createdAt);
  }
};

export default chatModel;
