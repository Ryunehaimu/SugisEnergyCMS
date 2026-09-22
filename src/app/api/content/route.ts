import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cmsPayloadSchema } from '@/lib/validations';
import { apiHandler } from '@/lib/api-handler';

export async function GET(request: NextRequest) {
  return apiHandler(request, async () => {
    const contents = await prisma.cmsContent.findMany();

    const data: Record<string, unknown> = {};
    contents.forEach((item: { key: string; data: unknown }) => {
      data[item.key] = item.data;
    });

    return NextResponse.json(data);
  });
}

export async function POST(request: NextRequest) {
  return apiHandler(request, async () => {
    const rawBody = await request.json();

    // 🔒 SECURITY: Validate entire payload against Zod schema
    const parsed = cmsPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request payload.', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const newData = parsed.data;

    // 🔒 SECURITY: Only iterate over validated, known keys (prevents prototype pollution)
    for (const [key, value] of Object.entries(newData)) {
      if (value === undefined) continue;
      await prisma.cmsContent.upsert({
        where: { key },
        update: { data: value as object },
        create: { key, data: value as object },
      });
    }

    return NextResponse.json({ success: true });
  });
}
