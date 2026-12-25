import 'server-only';
import { cache } from 'react';
import { revalidateTag, unstable_cache } from 'next/cache';
import faqData from '@/data/faqData';
import { EKSKUL_BAWAAN, GALERI_BAWAAN } from '@/data/galeri';
import { GURU_BAWAAN } from '@/data/guru';
import { PENGATURAN_BAWAAN } from '@/lib/cms/pengaturan';
import type { KontenCms, KunciKonten } from '@/lib/cms/tipe';
import { getSupabaseAdmin } from '@/lib/supabase/server';

/**
 * Pembacaan & penyimpanan isi CMS (tabel konten_situs).
 *
 * Isi bawaan dari kode dipakai selama admin belum menyimpan isi sendiri atau
 * tabelnya belum dibuat. Bila database sedang bermasalah, Next.js tetap memakai
 * isi terakhir yang berhasil dibaca, bukan isi bawaan yang sudah usang.
 */

const TAG_CMS = 'cms';
const SEDANG_BUILD = process.env.NEXT_PHASE === 'phase-production-build';

const BAWAAN: KontenCms = {
  pengaturan: PENGATURAN_BAWAAN,
  pengumuman: [],
  galeri: GALERI_BAWAAN,
  ekskul: EKSKUL_BAWAAN,
  faq: faqData,
  guru: GURU_BAWAAN,
};

/** PGRST205: tabel tidak ada di schema PostgREST; 42P01: tabel tidak ada di Postgres. */
export function isTabelBelumAda(error: { code?: string }): boolean {
  return error.code === 'PGRST205' || error.code === '42P01';
}

/**
 * Simpan hasil query di cache sampai admin menyimpan perubahan (atau 1 jam).
 * Saat build, kegagalan database tidak boleh menggagalkan deploy.
 */
export function cacheCms<T>(kunci: string, ambil: () => Promise<T>, cadanganBuild: T): () => Promise<T> {
  const tersimpan = unstable_cache(ambil, ['cms', kunci], { tags: [TAG_CMS], revalidate: 3600 });
  return async () => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return cadanganBuild; // dijalankan tanpa database
    try {
      return await tersimpan();
    } catch (err) {
      console.error(`[cms] Gagal membaca ${kunci}:`, err);
      if (SEDANG_BUILD) return cadanganBuild;
      throw err;
    }
  };
}

type Baris = { nilai: unknown; versi: number };

async function ambilBaris(kunci: KunciKonten): Promise<Baris | null> {
  const { data, error } = await getSupabaseAdmin()
    .from('konten_situs')
    .select('nilai, versi')
    .eq('kunci', kunci)
    .maybeSingle();
  if (error) {
    if (isTabelBelumAda(error)) return null;
    throw new Error(error.message);
  }
  return data;
}

function gabung<K extends KunciKonten>(kunci: K, baris: Baris | null): KontenCms[K] {
  if (!baris) return BAWAAN[kunci];
  // Pengaturan yang ditambahkan di versi baru belum ada di data lama
  if (kunci === 'pengaturan') return { ...BAWAAN.pengaturan, ...(baris.nilai as object) } as KontenCms[K];
  return baris.nilai as KontenCms[K];
}

/** Isi untuk halaman publik (lewat cache). */
export const ambilKonten = cache(async function <K extends KunciKonten>(kunci: K): Promise<KontenCms[K]> {
  return gabung(kunci, await cacheCms(kunci, () => ambilBaris(kunci), null)());
}) as <K extends KunciKonten>(kunci: K) => Promise<KontenCms[K]>;

export const ambilPengaturan = () => ambilKonten('pengaturan');

/** Isi terbaru untuk halaman admin (tanpa cache). versi 0 = belum pernah disimpan. */
export async function ambilKontenAdmin<K extends KunciKonten>(kunci: K): Promise<{ nilai: KontenCms[K]; versi: number }> {
  const baris = await ambilBaris(kunci);
  return { nilai: gabung(kunci, baris), versi: baris?.versi ?? 0 };
}

/** false = tabel CMS belum dibuat di Supabase, jadi admin belum bisa menyimpan. */
export async function isCmsSiap(): Promise<boolean> {
  const { error } = await getSupabaseAdmin().from('konten_situs').select('kunci').limit(1);
  return !error || !isTabelBelumAda(error);
}

export type HasilSimpan = { ok: true; versi: number } | { ok: false; status: number; error: string };

export const PESAN_BENTROK =
  'Isi ini baru saja diubah dari perangkat lain. Muat ulang halaman, lalu ulangi perubahan Anda.';
export const PESAN_TABEL_BELUM_ADA =
  'Tabel CMS belum dibuat di Supabase. Jalankan supabase/2026-12_cms.sql di SQL Editor.';

/** Ubah error Supabase menjadi pesan untuk admin. */
export function gagalSimpan(error: { code?: string; message: string }): HasilSimpan {
  if (error.code === '23505') return { ok: false, status: 409, error: PESAN_BENTROK };
  console.error('[cms] Gagal menyimpan:', error);
  if (isTabelBelumAda(error)) return { ok: false, status: 503, error: PESAN_TABEL_BELUM_ADA };
  return { ok: false, status: 500, error: 'Gagal menyimpan. Coba lagi beberapa saat.' };
}

export async function simpanKonten<K extends KunciKonten>(
  kunci: K,
  nilai: KontenCms[K],
  versi: number
): Promise<HasilSimpan> {
  const tabel = getSupabaseAdmin().from('konten_situs');
  const baru = { nilai, versi: versi + 1, updated_at: new Date().toISOString() };

  if (versi === 0) {
    const { error } = await tabel.insert({ kunci, ...baru });
    return error ? gagalSimpan(error) : { ok: true, versi: 1 };
  }

  const { data, error } = await tabel.update(baru).eq('kunci', kunci).eq('versi', versi).select('versi');
  if (error) return gagalSimpan(error);
  if (data.length === 0) return { ok: false, status: 409, error: PESAN_BENTROK };
  return { ok: true, versi: versi + 1 };
}

/**
 * Tampilkan perubahan di seluruh website tanpa deploy ulang.
 *
 * Mode "max": pengunjung pertama masih melihat versi lama sementara versi baru
 * dibuat di belakang layar (admin memancingnya lewat pancingHalaman di
 * app/admin/_cms/kirim.ts). Bila database sedang mati, versi lama terus dipakai,
 * jadi website tidak ikut mati. Jangan diganti ke { expire: 0 } atau
 * revalidatePath: keduanya membuang versi lama itu.
 */
export function segarkanSitus() {
  revalidateTag(TAG_CMS, 'max');
}
