/** Kirim permintaan ke API admin. Error yang dilempar sudah berupa pesan untuk admin. */
export async function kirim<T>(url: string, init: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, init);
  } catch {
    throw new Error('Tidak ada koneksi internet. Perubahan belum tersimpan.');
  }
  const json = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (res.status === 401) {
    // Jangan muat ulang halaman: isian yang belum tersimpan akan hilang
    throw new Error('Sesi login habis. Buka /admin di tab baru, masuk lagi, lalu kembali ke sini dan tekan Simpan.');
  }
  if (!res.ok) throw new Error(json.error ?? 'Terjadi kesalahan. Coba lagi.');
  return json;
}

export function kirimJson<T>(url: string, method: string, body: unknown): Promise<T> {
  return kirim<T>(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}

/** Minta server membuat versi baru halaman ini, supaya admin tidak melihat versi lama. */
export async function pancingHalaman(...path: string[]) {
  await Promise.all(path.map((p) => fetch(p, { cache: 'no-store' }).catch(() => {})));
}

const SISI_MAKS = 1600;

/** Sudut atas foto transparan = latarnya sudah dihapus. */
function isTanpaLatar(ctx: CanvasRenderingContext2D, lebar: number): boolean {
  return [2, lebar - 3].every((x) => ctx.getImageData(x, 2, 1, 1).data[3] < 20);
}

/**
 * Kecilkan foto di browser sebelum dikirim: hemat kuota admin, muat di batas
 * unggah server, dan data lokasi (EXIF) dari kamera HP ikut terbuang.
 */
async function kecilkanFoto(file: File): Promise<{ blob: Blob; tanpaLatar: boolean }> {
  let gambar: ImageBitmap;
  try {
    gambar = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(`"${file.name}" tidak bisa dibaca. Gunakan foto JPG atau PNG.`);
  }

  const skala = Math.min(1, SISI_MAKS / Math.max(gambar.width, gambar.height));
  const kanvas = document.createElement('canvas');
  kanvas.width = Math.round(gambar.width * skala);
  kanvas.height = Math.round(gambar.height * skala);
  const ctx = kanvas.getContext('2d')!;
  ctx.drawImage(gambar, 0, 0, kanvas.width, kanvas.height);
  gambar.close();

  const tanpaLatar = file.type !== 'image/jpeg' && isTanpaLatar(ctx, kanvas.width);
  const jadi = (tipe: string) =>
    new Promise<Blob | null>((resolve) => kanvas.toBlob(resolve, tipe, 0.82));

  // Safari belum bisa membuat WebP dan diam-diam mengembalikan PNG yang besar
  let blob = await jadi('image/webp');
  if (blob?.type !== 'image/webp') blob = await jadi(tanpaLatar ? 'image/png' : 'image/jpeg');
  if (!blob) throw new Error('Foto gagal diproses. Coba foto lain.');
  return { blob, tanpaLatar };
}

export async function unggahFoto(file: File): Promise<{ url: string; tanpaLatar: boolean }> {
  const { blob, tanpaLatar } = await kecilkanFoto(file);
  const form = new FormData();
  form.append('file', blob, 'foto');
  const { url } = await kirim<{ url: string }>('/api/admin/unggah-foto', { method: 'POST', body: form });
  return { url, tanpaLatar };
}
