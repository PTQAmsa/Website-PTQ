/**
 * Konfigurasi PSB (Penerimaan Santri Baru) yang diatur lewat kode. Biaya, batas
 * usia, dan tahun ajaran diatur admin di CMS (lihat lib/cms/pengaturan.ts).
 */

/**
 * Pembayaran online lewat Midtrans. Dimatikan selama perizinan Midtrans
 * belum selesai: pendaftaran selesai setelah formulir terkirim, admin tidak
 * bisa membuat link bayar, dan bagian pembayaran disembunyikan dari admin.
 * Ubah ke true setelah akun Midtrans production disetujui.
 */
export const PEMBAYARAN_ONLINE_AKTIF = false;

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Usia dalam tahun penuh pada `padaTanggal`; null bila tanggal tidak valid. */
export function hitungUsia(tanggalLahir: string, padaTanggal: string): number | null {
  const lahir = ISO_DATE.exec(tanggalLahir);
  const acuan = ISO_DATE.exec(padaTanggal);
  if (!lahir || !acuan) return null;

  const [ly, lm, ld] = lahir.slice(1).map(Number);
  const [ay, am, ad] = acuan.slice(1).map(Number);
  const cek = new Date(Date.UTC(ly, lm - 1, ld));
  if (cek.getUTCMonth() !== lm - 1 || cek.getUTCDate() !== ld) return null; // mis. 30 Februari

  return ay - ly - (am < lm || (am === lm && ad < ld) ? 1 : 0);
}

/** Tujuan semua tombol "Daftar" di website. */
export const URL_FORMULIR_PENDAFTARAN = '/pendaftaran-santri-baru#formulir';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}
