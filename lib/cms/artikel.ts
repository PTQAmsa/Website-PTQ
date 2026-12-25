import 'server-only';
import { cache } from 'react';
import { articles as artikelKode, type Article } from '@/data/articles';
import { KATEGORI_ARTIKEL, isPublished, todayInWib } from '@/lib/articles';
import { PESAN_BENTROK, cacheCms, gagalSimpan, isTabelBelumAda, type HasilSimpan } from '@/lib/cms/baca';
import { bersihkanHtml, isHtmlKosong } from '@/lib/cms/html';
import { IsianSalah, daftar, foto, tanggal, teks } from '@/lib/cms/validasi';
import { getSupabaseAdmin } from '@/lib/supabase/server';

/**
 * Artikel berasal dari dua tempat: data/articles.ts (artikel lama, di kode) dan
 * tabel `artikel` (ditulis lewat CMS). Bila slug-nya sama, versi CMS yang
 * dipakai, jadi mengedit artikel lama cukup menyimpan versi barunya di tabel
 * dan alamat halamannya tidak berubah.
 */

export type StatusArtikel = 'draf' | 'terbit';

export interface ArtikelCms extends Article {
  status: StatusArtikel;
  /** 0 = masih versi kode, belum pernah diedit lewat CMS. */
  versi: number;
}

type BarisArtikel = {
  slug: string;
  judul: string;
  ringkasan: string;
  isi: string;
  foto: string;
  galeri: string[];
  penulis: string;
  kategori: string;
  tag: string[];
  tanggal_terbit: string;
  jam_terbit: string | null;
  direvisi_pada: string | null;
  status: StatusArtikel | 'dihapus';
  versi: number;
};

const KOLOM =
  'slug, judul, ringkasan, isi, foto, galeri, penulis, kategori, tag, tanggal_terbit, jam_terbit, direvisi_pada, status, versi';

async function ambilBaris(): Promise<BarisArtikel[]> {
  const { data, error } = await getSupabaseAdmin().from('artikel').select(KOLOM);
  if (error) {
    if (isTabelBelumAda(error)) return [];
    throw new Error(error.message);
  }
  return data as BarisArtikel[];
}

function dariBaris(b: BarisArtikel): ArtikelCms {
  return {
    id: b.slug,
    title: b.judul,
    slug: b.slug,
    excerpt: b.ringkasan,
    content: b.isi,
    image: b.foto,
    gallery: b.galeri.length > 0 ? b.galeri : undefined,
    author: b.penulis,
    publishedAt: b.tanggal_terbit,
    publishedTime: b.jam_terbit ?? undefined,
    updatedAt: b.direvisi_pada ?? undefined,
    category: b.kategori,
    tags: b.tag,
    status: b.status === 'terbit' ? 'terbit' : 'draf',
    versi: b.versi,
  };
}

function gabungkan(baris: BarisArtikel[]): ArtikelCms[] {
  const slugCms = new Set(baris.map((b) => b.slug));
  return [
    ...artikelKode.filter((a) => !slugCms.has(a.slug)).map((a) => ({ ...a, status: 'terbit' as const, versi: 0 })),
    ...baris.filter((b) => b.status !== 'dihapus').map(dariBaris),
  ].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

const ambilBarisCache = cache(cacheCms<BarisArtikel[]>('artikel', ambilBaris, []));

/** Artikel yang sudah terbit, terbaru lebih dulu. */
export async function getPublishedArticles(now = new Date()): Promise<Article[]> {
  return gabungkan(await ambilBarisCache()).filter((a) => a.status === 'terbit' && isPublished(a, now));
}

export async function getPublishedArticle(slug: string): Promise<Article | undefined> {
  return (await getPublishedArticles()).find((a) => a.slug === slug);
}

/** Semua artikel termasuk draf & terjadwal, langsung dari database. Khusus admin. */
export async function getAllArticles(): Promise<ArtikelCms[]> {
  return gabungkan(await ambilBaris());
}

export async function getArticleBySlug(slug: string): Promise<ArtikelCms | undefined> {
  return (await getAllArticles()).find((a) => a.slug === slug);
}

/** Periksa isian editor. Draf boleh belum lengkap; judul tetap wajib. */
function periksaArtikel(input: unknown) {
  if (!input || typeof input !== 'object') throw new IsianSalah('Data artikel tidak valid.');
  const o = input as Record<string, unknown>;
  const terbit = o.status === 'terbit';

  const slug = teks(o.slug, 'Alamat artikel', 100);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new IsianSalah('Alamat artikel hanya boleh huruf kecil, angka, dan tanda hubung.');
  }
  const kategori = teks(o.category, 'Kategori', 40, terbit);
  if (kategori && !KATEGORI_ARTIKEL.includes(kategori)) throw new IsianSalah('Pilih kategori dari daftar.');
  const jam = teks(o.publishedTime, 'Jam terbit', 5, false);
  if (jam && !/^([01]\d|2[0-3]):[0-5]\d$/.test(jam)) throw new IsianSalah('Jam terbit tidak valid.');
  const isi = bersihkanHtml(teks(o.content, 'Isi artikel', 200_000, false));
  if (terbit && isHtmlKosong(isi)) throw new IsianSalah('Isi artikel wajib diisi.');

  return {
    slug,
    judul: teks(o.title, 'Judul', 150),
    ringkasan: teks(o.excerpt, 'Ringkasan', 400, terbit),
    isi,
    foto: foto(o.image, 'Foto utama', terbit),
    galeri: daftar(o.gallery ?? [], 'Foto tambahan', 12, (f, n) => foto(f, `Foto tambahan ${n}`)),
    penulis: teks(o.author, 'Penulis', 60, terbit),
    kategori,
    tag: daftar(o.tags ?? [], 'Tag', 8, (t) => teks(t, 'Tag', 40).toLowerCase()),
    tanggal_terbit: tanggal(o.publishedAt, 'Tanggal terbit'),
    jam_terbit: jam || null,
    status: (terbit ? 'terbit' : 'draf') as StatusArtikel,
  };
}

/** Simpan artikel baru (slugLama null) atau perubahan artikel yang sudah ada. */
export async function simpanArtikel(input: unknown, slugLama: string | null, versi: number): Promise<HasilSimpan> {
  const data = periksaArtikel(input);
  const tabel = getSupabaseAdmin().from('artikel');
  const sekarang = new Date().toISOString();

  if (slugLama === null) {
    if (artikelKode.some((a) => a.slug === data.slug)) {
      return { ok: false, status: 409, error: 'Alamat artikel ini sudah dipakai. Ubah judul atau alamatnya.' };
    }
    const { error } = await tabel.insert({ ...data, versi: 1, updated_at: sekarang });
    if (error?.code === '23505') {
      return { ok: false, status: 409, error: 'Alamat artikel ini sudah dipakai. Ubah judul atau alamatnya.' };
    }
    return error ? gagalSimpan(error) : { ok: true, versi: 1 };
  }

  // Alamat artikel lama tidak pernah berubah, supaya link & posisi di Google aman
  if (data.slug !== slugLama) return { ok: false, status: 400, error: 'Alamat artikel tidak bisa diubah.' };
  const lama = await getArticleBySlug(slugLama);
  if (!lama) return { ok: false, status: 404, error: 'Artikel tidak ditemukan.' };
  if (lama.versi !== versi) return { ok: false, status: 409, error: PESAN_BENTROK };

  const isiBerubah = lama.title !== data.judul || bersihkanHtml(lama.content) !== data.isi;
  const direvisi = lama.status === 'terbit' && isPublished(lama) && isiBerubah;
  const baru = {
    ...data,
    direvisi_pada: direvisi ? todayInWib() : lama.updatedAt ?? null,
    versi: versi + 1,
    updated_at: sekarang,
  };

  if (versi === 0) {
    const { error } = await tabel.insert(baru);
    return error ? gagalSimpan(error) : { ok: true, versi: 1 };
  }
  const { data: hasil, error } = await tabel.update(baru).eq('slug', slugLama).eq('versi', versi).select('versi');
  if (error) return gagalSimpan(error);
  if (hasil.length === 0) return { ok: false, status: 409, error: PESAN_BENTROK };
  return { ok: true, versi: versi + 1 };
}

export async function hapusArtikel(slug: string): Promise<HasilSimpan> {
  const lama = await getArticleBySlug(slug);
  if (!lama) return { ok: false, status: 404, error: 'Artikel tidak ditemukan.' };
  const tabel = getSupabaseAdmin().from('artikel');

  // Artikel yang ada di kode tidak bisa dihapus dari sini, cukup disembunyikan
  if (artikelKode.some((a) => a.slug === slug)) {
    const { error } = await tabel.upsert({
      slug,
      judul: lama.title,
      tanggal_terbit: lama.publishedAt,
      status: 'dihapus',
      versi: lama.versi + 1,
      updated_at: new Date().toISOString(),
    });
    return error ? gagalSimpan(error) : { ok: true, versi: lama.versi + 1 };
  }
  const { error } = await tabel.delete().eq('slug', slug);
  return error ? gagalSimpan(error) : { ok: true, versi: 0 };
}
