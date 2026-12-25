import type { Article } from '@/data/articles';

/**
 * Artikel terjadwal: artikel baru tampil (halaman, daftar, sitemap) mulai
 * jam `publishedTime` (default 00:00) WIB pada tanggal `publishedAt`. Halaman
 * artikel di-revalidate tiap jam, jadi artikel muncul paling lambat ±1 jam
 * setelah jam terbit tanpa deploy.
 *
 * File ini hanya berisi fungsi bantu; daftar artikelnya ada di lib/cms/artikel.ts.
 */

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

function wibNow(now: Date): { date: string; time: string } {
  const iso = new Date(now.getTime() + WIB_OFFSET_MS).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

/** Tanggal hari ini di WIB, format YYYY-MM-DD. */
export function todayInWib(now = new Date()): string {
  return wibNow(now).date;
}

export function isPublished(article: Pick<Article, 'publishedAt' | 'publishedTime'>, now = new Date()): boolean {
  const { date, time } = wibNow(now);
  if (article.publishedAt !== date) return article.publishedAt < date;
  return (article.publishedTime ?? '00:00') <= time;
}

/** Jumlah hari (WIB) sampai artikel terbit; 0 = hari ini, negatif = sudah lewat. */
export function daysUntilPublish(article: Pick<Article, 'publishedAt'>, now = new Date()): number {
  const DAY_MS = 24 * 60 * 60 * 1000;
  return Math.round(
    (Date.parse(`${article.publishedAt}T00:00:00Z`) - Date.parse(`${todayInWib(now)}T00:00:00Z`)) / DAY_MS
  );
}

/** "2026-01-11" → "11 Januari 2026" */
export function formatArticleDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00+07:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });
}

export const KATEGORI_ARTIKEL = [
  'Kegiatan',
  'Kehidupan Santri',
  'Tahfidz & Tadabbur',
  'Pendidikan',
  'Parenting',
  'Info PSB',
];

/** "Cara Menyiapkan Mental Anak!" → "cara-menyiapkan-mental-anak" */
export function buatSlug(judul: string): string {
  return judul
    .normalize('NFKD')
    .replace(/[̀-ͯ'’‘`"]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}
