import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { apiHandler } from '@/lib/api-handler';

const MAX_PATH_LENGTH = 200;
const MAX_ID_LENGTH = 64;

export async function POST(request: NextRequest) {
  return apiHandler(request, async () => {
    let body: { path?: unknown; visitorId?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }

    const { path, visitorId } = body;

    if (
      typeof path !== 'string' ||
      typeof visitorId !== 'string' ||
      !path.startsWith('/') ||
      path.length > MAX_PATH_LENGTH ||
      visitorId.length === 0 ||
      visitorId.length > MAX_ID_LENGTH ||
      path.startsWith('/admin') ||
      path.startsWith('/api')
    ) {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }

    await prisma.pageView.create({ data: { path, visitorId } });

    return NextResponse.json({ success: true });
  });
}
