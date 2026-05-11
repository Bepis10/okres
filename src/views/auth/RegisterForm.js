/**
 * VISTA: Formulario de Registro
 * 
 * UI: Inputs de Nombre, Email, Password, Confirm Password.
 * Lógica: Validar complejidad de password según NIST.
 */
'use client';

export default function RegisterForm() {
  return (
    <form className="space-y-4 p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold">Crear Cuenta</h2>
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input type="email" className="w-full border rounded p-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Contraseña</label>
        <input type="password" className="w-full border rounded p-2" />
      </div>
      <button className="w-full bg-green-600 text-white p-2 rounded">Registrarse</button>
    </form>
  );
}
