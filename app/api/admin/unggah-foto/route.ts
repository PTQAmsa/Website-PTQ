import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/admin-auth';
import { BUCKET_MEDIA } from '@/lib/cms/media';
import { getSupabaseAdmin } from '@/lib/supabase/server';

const MAKS_BYTE = 4 * 1024 * 1024; // di bawah batas body Vercel (4,5 MB)

/** Kenali jenis gambar dari isinya, bukan dari nama file atau Content-Type kiriman. */
function jenisGambar(b: Uint8Array): { ext: string; mime: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', mime: 'image/jpeg' };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', mime: 'image/png' };
  const teks = String.fromCharCode(...b.slice(0, 12));
  if (teks.startsWith('RIFF') && teks.endsWith('WEBP')) return { ext: 'webp', mime: 'image/webp' };
  return null;
}

/** Admin mengunggah foto website. Foto sudah dikecilkan di browser (lib/cms/kecilkan-foto.ts). */
export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'Foto tidak ditemukan' }, { status: 400 });
  if (file.size > MAKS_BYTE) return NextResponse.json({ error: 'Ukuran foto terlalu besar' }, { status: 413 });

  const isi = new Uint8Array(await file.arrayBuffer());
  const jenis = jenisGambar(isi);
  if (!jenis) return NextResponse.json({ error: 'Format foto harus JPG, PNG, atau WebP' }, { status: 400 });

  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${jenis.ext}`;
  const bucket = getSupabaseAdmin().storage.from(BUCKET_MEDIA);
  const { error } = await bucket.upload(path, isi, { contentType: jenis.mime, cacheControl: '31536000' });
  if (error) {
    console.error('[unggah-foto] Gagal:', error.message);
    const belumAda = /bucket not found/i.test(error.message);
    return NextResponse.json(
      { error: belumAda ? 'Penyimpanan foto belum dibuat. Jalankan supabase/2026-12_cms.sql di Supabase.' : 'Gagal mengunggah foto. Coba lagi.' },
      { status: belumAda ? 503 : 500 }
    );
  }

  return NextResponse.json({ url: bucket.getPublicUrl(path).data.publicUrl });
}
