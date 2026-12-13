import { articles, type Article } from '@/data/articles';

/**
 * Artikel terjadwal: artikel baru tampil (halaman, daftar, sitemap) mulai
 * jam `publishedTime` (default 00:00) WIB pada tanggal `publishedAt`. Halaman
 * artikel di-revalidate tiap jam, jadi artikel muncul paling lambat ±1 jam
 * setelah jam terbit tanpa deploy.
 */

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

function wibNow(now: Date): { date: string; time: string } {
  const iso = new Date(now.getTime() + WIB_OFFSET_MS).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}

function todayInWib(now: Date): string {
  return wibNow(now).date;
}

export function isPublished(article: Article, now = new Date()): boolean {
  const { date, time } = wibNow(now);
  if (article.publishedAt !== date) return article.publishedAt < date;
  return (article.publishedTime ?? '00:00') <= time;
}

/** Artikel yang sudah terbit, terbaru lebih dulu. */
export function getPublishedArticles(now = new Date()): Article[] {
  return articles
    .filter((article) => isPublished(article, now))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedArticle(slug: string, now = new Date()): Article | undefined {
  const article = articles.find((a) => a.slug === slug);
  return article && isPublished(article, now) ? article : undefined;
}

/** Semua artikel termasuk yang terjadwal, terbaru lebih dulu. Khusus halaman admin. */
export function getAllArticles(): Article[] {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Cari artikel tanpa memeriksa jadwal terbit. Khusus pratinjau admin. */
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** Jumlah hari (WIB) sampai artikel terbit; 0 = hari ini, negatif = sudah lewat. */
export function daysUntilPublish(article: Article, now = new Date()): number {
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
