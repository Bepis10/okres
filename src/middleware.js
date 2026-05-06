import { NextResponse } from 'next/server';

/**
 * Punto de Aplicación de Políticas (PEP)
 * Aquí se pueden implementar controles de acceso, logs de auditoría, etc.
 */
export function middleware(request) {
  const response = NextResponse.next();
  
  // Ejemplo: Añadir headers de seguridad o logs
  console.log(`[PEP] Request: ${request.method} ${request.url}`);
  
  return response;
}

export const config = {
  matcher: '/api/:path*', // Aplicar solo a rutas de API por ahora
};
