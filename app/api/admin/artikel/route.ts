import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/admin-auth';
import { hapusArtikel, simpanArtikel } from '@/lib/cms/artikel';
import { segarkanSitus, type HasilSimpan } from '@/lib/cms/baca';
import { IsianSalah } from '@/lib/cms/validasi';

function jawab(hasil: HasilSimpan) {
  if (!hasil.ok) return NextResponse.json({ error: hasil.error }, { status: hasil.status });
  segarkanSitus();
  return NextResponse.json({ versi: hasil.versi });
}

/** Simpan artikel baru (slugLama null) atau perubahan artikel. */
export async function PUT(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = (await req.json().catch(() => null)) as { artikel?: unknown; slugLama?: unknown; versi?: unknown } | null;
  if (!body || !Number.isInteger(body.versi) || (body.slugLama !== null && typeof body.slugLama !== 'string')) {
    return NextResponse.json({ error: 'Permintaan tidak valid' }, { status: 400 });
  }

  try {
    return jawab(await simpanArtikel(body.artikel, body.slugLama as string | null, body.versi as number));
  } catch (err) {
    if (err instanceof IsianSalah) return NextResponse.json({ error: err.message }, { status: 400 });
    throw err;
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const slug = req.nextUrl.searchParams.get('slug');
  if (!slug) return NextResponse.json({ error: 'Permintaan tidak valid' }, { status: 400 });
  return jawab(await hapusArtikel(slug));
}
