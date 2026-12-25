/** Alamat utama website. ptqamsa.id (tanpa www) dialihkan ke sini. */
export const SITE_URL = 'https://www.ptqamsa.id';

/** "/galeri/a.jpg" → alamat lengkap; foto dari CMS sudah berupa alamat lengkap. */
export function urlLengkap(path: string): string {
  return path.startsWith('/') ? `${SITE_URL}${path}` : path;
}
