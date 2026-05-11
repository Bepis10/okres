import { NextResponse } from 'next/server';

/**
 * PEP (Policy Enforcement Point) - NIST SP 800-207
 * 
 * Este middleware actúa como el punto de interceptación central para 
 * verificar identidades y permisos antes de permitir el acceso a recursos 
 * sensibles como /home o /chat.
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // TODO: Implementar lógica de validación de sesión y autorización dinámica
  console.log(`[ZTA_INTERCEPT]: Petición a ${pathname} desde ${request.ip || 'unknown IP'}`);
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/home/:path*', '/chat/:path*', '/api/:path*'],
};
