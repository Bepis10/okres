import { db } from './db';
import { auditLogs } from './schema';

/**
 * MODELO: Auditoría (NIST SP 800-218 PW.5.1)
 * 
 * Funciones:
 * - logAction: Registra una acción crítica en la DB de forma persistente.
 */

export const auditModel = {
  logAction: async ({ userId, action, ipAddress, userAgent }) => {
    try {
      await db.insert(auditLogs).values({
        userId,
        action,
        ipAddress,
        userAgent,
        createdAt: new Date(),
      });
    } catch (error) {
      console.error('[AUDIT_LOG_ERROR]:', error);
    }
  }
};

export default auditModel;
