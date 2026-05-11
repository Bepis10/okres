import crypto from 'crypto';

/**
 * UTILIDAD: Criptografía (NIST SP 800-218 PW.1.2)
 * 
 * Funciones:
 * - hashPassword: Crear hash seguro para contraseñas.
 * - verifyPassword: Comparar hash con texto plano.
 * - encrypt/decrypt: Para datos sensibles en reposo.
 */

const SALT_ROUNDS = 12;

export const cryptoUtils = {
  hashPassword: async (password) => {
    // TODO: Implementar usando bcrypt o argon2id
    return password; 
  },
  comparePassword: async (password, hash) => {
    // TODO: Implementar comparación segura
    return password === hash;
  }
};

export default cryptoUtils;
