import { NextResponse } from 'next/server';
import chatController from '@/controllers/chatController';

/**
 * Endpoint de Chat RAG
 * Orquestado por el ChatController
 */
export async function POST(req) {
  try {
    const body = await req.json();
    const result = await chatController.handleMessage(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error('[API_CHAT_ERROR]:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
