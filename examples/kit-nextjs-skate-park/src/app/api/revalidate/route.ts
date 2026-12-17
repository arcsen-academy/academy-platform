
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const secret = process.env.FALCON_WEBHOOK_SECRET;

  // Reject requests if the secret is missing or incorrect.
  if (!secret || req.headers.get('x-falcon-secret') !== secret) {
    return NextResponse.json(
      { error: 'unauthorized' },
      { status: 401 }
    );
  }

  const body = await req.json().catch(() => ({}));
  const paths: string[] = Array.isArray(body.paths)
    ? body.paths
    : [];

  if (paths.length) {
    paths.forEach((path) => revalidatePath(path));
  } else {
    revalidatePath('/[site]/[locale]/[[...path]]', 'page');
  }

  return NextResponse.json({
    revalidated: true,
    paths,
    now: Date.now()
  });
}
