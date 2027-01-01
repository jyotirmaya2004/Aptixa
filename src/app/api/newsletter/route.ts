import { NextResponse } from 'next/server';
import { z } from 'zod';
import { readJsonStore, writeJsonStore } from '@/lib/json-store';

interface NewsletterStore {
  subscribers: Array<{ email: string; subscribedAt: string }>;
}

const SubscribeSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const parsed = SubscribeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid email address.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const store = await readJsonStore<NewsletterStore>('newsletter.json', () => ({
      subscribers: [],
    }));

    if (!store.subscribers.some((s) => s.email === email)) {
      store.subscribers.push({
        email,
        subscribedAt: new Date().toISOString(),
      });
      await writeJsonStore('newsletter.json', store);
    }

    return NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      { error: 'Unable to save subscription.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
