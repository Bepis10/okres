/**
 * VISTA: Formulario de Acceso
 * 
 * UI: Inputs de Email, Password y Botón de Submit.
 * Lógica: Validar cliente con Zod y llamar a authController.
 */
'use client';

export default function LoginForm() {
  return (
    <form className="space-y-4 p-6 bg-white shadow rounded">
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input type="email" className="w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Contraseña</label>
        <input type="password" className="w-full border rounded p-2" />
      </div>
      <button className="w-full bg-blue-600 text-white p-2 rounded">Entrar</button>
    </form>
  );
}
