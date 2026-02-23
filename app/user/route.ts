import { NextResponse } from 'next/server';
import grpcClient from '@/lib/grpc-client';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name') || 'User';

    // ครอบด้วย Promise เพื่อให้ใช้ async/await ได้สวยๆ
    const result = await new Promise((resolve, reject) => {
      grpcClient.SayHello({ name }, (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}