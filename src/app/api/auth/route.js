/**
 * API: /api/auth
 * 
 * Desarrollo: Implementar endpoints de NextAuth o custom handlers para:
 * - POST /login
 * - POST /register
 * - GET /session
 */
import { NextResponse } from 'next/server';

export async function POST(req) {
  return NextResponse.json({ message: 'Auth endpoint - Placeholder' });
}
