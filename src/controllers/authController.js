/**
 * CONTROLADOR: Autenticación
 * 
 * Responsabilidades:
 * - Validar credenciales de usuario.
 * - Gestionar sesiones JWT o NextAuth.
 * - Registrar eventos de login en AuditLog.
 */

export const authController = {
  login: async (email, password) => {
    // TODO: Implementar lógica de verificación y auditoría
  },
  register: async (userData) => {
    // TODO: Implementar registro con hashing src/utils/crypto.js
  }
};

export default authController;
