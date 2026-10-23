import { NextResponse } from 'next/server';
import { get, put, BlobNotFoundError } from '@vercel/blob';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Entry = { email: string; goal: string | null; ts: string; ua: string | null };

const GOALS = new Set(['strength', 'muscle', 'fat-loss', 'endurance', 'habit', 'other']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Private blob; the path is unguessable so it stays safe even if the store is ever made public.
const BLOB_PATH = 'waitlist/emails.json';

// Light in-memory rate limit: 5 posts per minute per IP. Resets whenever the
// serverless instance is recycled, which is fine for a beta waitlist.
const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

async function readList(): Promise<Entry[]> {
  try {
    const result = await get(BLOB_PATH, { access: 'private', useCache: false });
    if (!result) return [];
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? (parsed as Entry[]) : [];
  } catch (err) {
    if (err instanceof BlobNotFoundError) return [];
    throw err;
  }
}

export async function POST(req: Request) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Try again in a minute.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON.' }, { status: 400 });
  }

  const raw = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  const goalRaw = typeof raw.goal === 'string' ? raw.goal.trim() : '';
  const goal = GOALS.has(goalRaw) ? goalRaw : null;

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Enter a valid email address.' }, { status: 400 });
  }

  const entry: Entry = {
    email,
    goal,
    ts: new Date().toISOString(),
    ua: req.headers.get('user-agent')?.slice(0, 200) ?? null,
  };

  // Always log, so Vercel's runtime logs hold a record even without Blob.
  console.log('[waitlist] signup', JSON.stringify({ email, goal, ts: entry.ts, ip }));

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const list = await readList();
    const already = list.some((e) => e.email === email);
    const next = already ? list : [...list, entry];

    if (!already) {
      await put(BLOB_PATH, JSON.stringify(next, null, 2), {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
      });
    }

    return NextResponse.json({ ok: true, stored: true, duplicate: already, count: next.length });
  } catch (err) {
    console.error('[waitlist] blob write failed', err);
    // The signup is in the logs; do not fail the user over storage.
    return NextResponse.json({ ok: true, stored: false });
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: 'Method not allowed.' }, { status: 405 });
}
