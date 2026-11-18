/**
 * Penulis artikel. Kunci = nilai `author` di data/articles.ts.
 * `peran` tampil di bawah judul artikel dan dikirim ke Google sebagai jabatan.
 */
export const authors: Record<string, { peran: string }> = {
  Bez: { peran: 'Guru PTQ Amsa001' },
  Raihan: { peran: 'Guru tetap PTQ Amsa001' },
  HB: { peran: 'Guru tetap PTQ Amsa001' },
};

export function authorRole(name: string): string | undefined {
  return authors[name]?.peran;
}
