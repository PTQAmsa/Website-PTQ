import { nomorWaInternasional } from '@/lib/psb/pilihan';

/**
 * Pengaturan website yang bisa diubah admin di /admin/konten/pengaturan.
 * Nilai di PENGATURAN_BAWAAN dipakai sampai admin menyimpan nilainya sendiri.
 * File ini aman dipakai di komponen browser; pembacaannya ada di lib/cms/baca.ts.
 */
export interface Pengaturan {
  psbDibuka: boolean;
  pesanTutup: string;
  /** Tahun mulai ajaran, mis. 2027 untuk 2027/2028. */
  tahunAjaran: number;
  tahunHijriah: string;
  /** Batas usia dihitung per 1 Juli tahun ajaran, bukan saat mendaftar. */
  usiaMin: number;
  usiaMax: number;
  bannerBeranda: string;
  bannerPsb: string;
  biayaPendaftaran: number;
  biayaPerlengkapan: number;
  biayaWakaf: number;
  biayaSpp: number;
  biayaMakan: number;
  biayaLaundry: number;
  /** Format internasional tanpa tanda plus, mis. 6285692253516. */
  whatsapp: string;
  email: string;
  /** Nama akun tanpa @. */
  instagram: string;
  youtube: string;
  facebook: string;
  alamat: string;
  maps: string;
  videoProfil: string;
}

export const PENGATURAN_BAWAAN: Pengaturan = {
  psbDibuka: true,
  pesanTutup:
    'Pendaftaran santri baru sedang ditutup. Silakan hubungi admin untuk informasi gelombang berikutnya.',
  tahunAjaran: 2027,
  tahunHijriah: '1449-1450',
  usiaMin: 11,
  usiaMax: 15,
  bannerBeranda: '/psb-banner.jpg',
  bannerPsb: '/banner-psb-2027.jpg',
  biayaPendaftaran: 200_000,
  biayaPerlengkapan: 1_000_000,
  biayaWakaf: 5_000_000,
  biayaSpp: 600_000,
  biayaMakan: 550_000,
  biayaLaundry: 200_000,
  whatsapp: '6285692253516',
  email: 'pesantrentaddaburquran@gmail.com',
  instagram: 'ptqamsa001',
  youtube: 'https://www.youtube.com/@pesantrentadabburalquranamsa',
  facebook: 'https://www.facebook.com/profile.php?id=61595199511907',
  alamat:
    'Jl. Cikopo Selatan, Gg. Yulias, Kampung Sukabirus, Desa Gadog, Kec Megamendung, Kab. Bogor, Jawa Barat 16770',
  maps: 'https://maps.app.goo.gl/1H7EXzVznGXvpLG7A',
  videoProfil: 'https://www.youtube.com/watch?v=TX95SRptQBo',
};

/** "2027-2028" (atau pemisah lain, mis. "/"). */
export function tahunAjaran(p: Pengaturan, pemisah = '-'): string {
  return `${p.tahunAjaran}${pemisah}${p.tahunAjaran + 1}`;
}

export function tahunAjaranLengkap(p: Pengaturan): string {
  return `${tahunAjaran(p)} M / ${p.tahunHijriah} H`;
}

export function awalTahunAjaran(p: Pengaturan): string {
  return `${p.tahunAjaran}-07-01`;
}

export function labelAwalTahunAjaran(p: Pengaturan): string {
  return `Juli ${p.tahunAjaran}`;
}

export function rentangUsia(p: Pengaturan): string {
  return `${p.usiaMin}–${p.usiaMax}`;
}

export function totalIuranBulanan(p: Pengaturan): number {
  return p.biayaSpp + p.biayaMakan + p.biayaLaundry;
}

/** "6285692253516" → "+62 856-9225-3516" */
export function tampilWhatsApp(nomor: string): string {
  return nomorWaInternasional(nomor).replace(/^62(\d{3})(\d{4})(\d+)$/, '+62 $1-$2-$3');
}

/** ID video dari berbagai bentuk link YouTube; null bila tidak dikenali. */
export function idVideoYoutube(link: string): string | null {
  const cocok = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})(?![\w-])/.exec(link);
  return cocok?.[1] ?? null;
}
