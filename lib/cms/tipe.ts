import type { FaqCategory } from '@/data/faqData';
import type { Guru } from '@/data/guru';
import type { Pengaturan } from '@/lib/cms/pengaturan';

export interface FotoGaleri {
  id: string;
  foto: string;
  keterangan: string;
}

export interface Ekskul {
  id: string;
  nama: string;
  foto1: string;
  /** Muncul saat kursor diarahkan ke foto. Boleh kosong. */
  foto2: string;
}

export interface Pengumuman {
  id: string;
  judul: string;
  isi: string;
  tautan: string;
  labelTautan: string;
  /** YYYY-MM-DD (WIB). */
  mulai: string;
  /** YYYY-MM-DD; kosong = tampil terus. */
  selesai: string;
}

/** Isi tabel konten_situs per kunci. */
export interface KontenCms {
  pengaturan: Pengaturan;
  pengumuman: Pengumuman[];
  galeri: FotoGaleri[];
  ekskul: Ekskul[];
  faq: FaqCategory[];
  guru: Guru[];
}

export type KunciKonten = keyof KontenCms;

export const JUDUL_KONTEN: Record<KunciKonten, string> = {
  pengaturan: 'PSB & Kontak',
  pengumuman: 'Pengumuman',
  galeri: 'Galeri',
  ekskul: 'Ekstrakurikuler',
  faq: 'Tanya Jawab (FAQ)',
  guru: 'Dewan Guru',
};

export function isKunciKonten(value: unknown): value is KunciKonten {
  return typeof value === 'string' && Object.keys(JUDUL_KONTEN).includes(value);
}
