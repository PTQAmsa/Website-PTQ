/** Bucket publik untuk foto website (lihat supabase/2026-12_cms.sql). */
export const BUCKET_MEDIA = 'media-situs';

/**
 * Foto yang boleh dipakai di website: file di folder public/ ("/galeri/a.jpg")
 * atau hasil unggahan ke bucket media-situs. Alamat lain ditolak, supaya tidak
 * ada gambar dari situs luar yang bisa berubah atau melacak pengunjung.
 */
export function isFotoSitus(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 400 || value.includes('..')) return false;
  if (/^\/(?!\/)[\w\-./ ()%]+\.(jpe?g|png|webp)$/i.test(value)) return true;
  const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabase) return false;
  return (
    value.startsWith(`${supabase.replace(/\/+$/, '')}/storage/v1/object/public/${BUCKET_MEDIA}/`) &&
    /^[\w\-./:]+\.(jpg|png|webp)$/.test(value)
  );
}
