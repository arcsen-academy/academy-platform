import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

const SITE = process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || 'nouranatef';

type ItemPayload = {
  Path?: string;
  path?: string;
  Language?: string;
  language?: string;
};

/**
 * Turn a Sitecore item path into the real Next.js route.
 * /sitecore/content/.../Home/destinations/AlUla + ar
 *   → /nouranatef/ar/destinations/alula
 */
function routeFromItem(item: ItemPayload | undefined): string | null {
  if (!item) return null;

  const rawPath = String(item.Path ?? item.path ?? '').trim();
  const language = String(item.Language ?? item.language ?? '').trim();
  if (!rawPath || !language) return null;

  const homeMatch = rawPath.match(/\/home\/(.+)$/i);
  const contentPath = (homeMatch ? homeMatch[1] : rawPath.replace(/^\//, '')).toLowerCase();
  if (!contentPath || contentPath.includes('..')) return null;

  return `/${SITE}/${language}/${contentPath}`;
}

export async function POST(req: NextRequest) {
  console.log(
    '[revalidate]',
    new Date().toISOString(),
    req.headers.has('x-falcon-secret') ? 'secret sent' : 'no secret'
  );

  // Only callers that know the secret may refresh the site.
  if (req.headers.get('x-falcon-secret') !== process.env.FALCON_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const requested: string[] = Array.isArray(body.paths) ? body.paths : [];
  const item = (body.Item ?? body.item) as ItemPayload | undefined;
  const itemRoute = requested.length ? null : routeFromItem(item);

  const paths = requested.length ? requested : itemRoute ? [itemRoute] : [];

  if (paths.length) {
    paths.forEach((path) => revalidatePath(path));
  } else {
    revalidatePath('/[site]/[locale]/[[...path]]', 'page'); // every CMS page
  }

  // Answer fast: each page regenerates on its next visit.
  return NextResponse.json({ revalidated: true, paths, now: Date.now() });
}
