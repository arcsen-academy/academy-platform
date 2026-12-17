import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  console.log('[revalidate]', new Date().toISOString(), req.headers.has('x-falcon-secret') ? 'secret sent' : 'no secret');
  // Only callers that know the secret may refresh the site.
  if (req.headers.get('x-falcon-secret') !== process.env.FALCON_WEBHOOK_SECRET) {
    console.log('[revalidate] rejected with 401');
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => ({}));
  const paths: string[] = Array.isArray(body.paths) ? body.paths : [];

  if (paths.length) {
    paths.forEach((p) => revalidatePath(p));          // only these pages
  } else {
    revalidatePath('/[site]/[locale]/[[...path]]', 'page'); // every CMS page
  }
  // Answer fast: each page regenerates on its next visit.
  return NextResponse.json({ revalidated: true, paths, now: Date.now() });
}