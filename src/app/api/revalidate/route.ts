import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const headerSecret = request.headers.get('x-sanity-secret');

  if (!secret || headerSecret !== secret) {
    return NextResponse.json({ ok: false, error: 'Yetkisiz istek.' }, { status: 401 });
  }

  revalidatePath('/');
  revalidatePath('/hakkimda');
  revalidatePath('/calisma-alanlari');
  revalidatePath('/yazilar');
  revalidatePath('/yazilar/[slug]', 'page');
  revalidatePath('/iletisim');
  revalidatePath('/sitemap.xml');

  return NextResponse.json({ ok: true, revalidated: true });
}
