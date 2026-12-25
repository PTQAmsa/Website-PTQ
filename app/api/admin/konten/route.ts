import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/admin-auth';
import { segarkanSitus, simpanKonten } from '@/lib/cms/baca';
import { isKunciKonten } from '@/lib/cms/tipe';
import { IsianSalah, periksaKonten } from '@/lib/cms/validasi';

/** Admin menyimpan satu jenis isi website (pengaturan, galeri, faq, ...). */
export async function PUT(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = (await req.json().catch(() => null)) as { kunci?: unknown; nilai?: unknown; versi?: unknown } | null;
  if (!body || !isKunciKonten(body.kunci) || !Number.isInteger(body.versi)) {
    return NextResponse.json({ error: 'Permintaan tidak valid' }, { status: 400 });
  }

  try {
    const nilai = periksaKonten(body.kunci, body.nilai);
    const hasil = await simpanKonten(body.kunci, nilai, body.versi as number);
    if (!hasil.ok) return NextResponse.json({ error: hasil.error }, { status: hasil.status });
    segarkanSitus();
    return NextResponse.json({ versi: hasil.versi, nilai });
  } catch (err) {
    if (err instanceof IsianSalah) return NextResponse.json({ error: err.message }, { status: 400 });
    throw err;
  }
}
