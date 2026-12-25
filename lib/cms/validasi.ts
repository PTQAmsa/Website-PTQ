import { isFotoSitus } from '@/lib/cms/media';
import { idVideoYoutube } from '@/lib/cms/pengaturan';
import type { KontenCms, KunciKonten } from '@/lib/cms/tipe';
import { POLA_EMAIL, POLA_WHATSAPP, nomorWaInternasional } from '@/lib/psb/pilihan';

/**
 * Pemeriksaan isi CMS di server sebelum disimpan. Hanya kolom yang dikenal yang
 * ikut tersimpan. Pesan error langsung ditampilkan ke admin.
 */
export class IsianSalah extends Error {}

type Obj = Record<string, unknown>;

function objek(v: unknown, nama: string): Obj {
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new IsianSalah(`${nama} tidak valid.`);
  return v as Obj;
}

export function teks(v: unknown, nama: string, maks: number, wajib = true): string {
  if (v === undefined || v === null) v = '';
  if (typeof v !== 'string') throw new IsianSalah(`${nama} tidak valid.`);
  const hasil = v.replace(/\r\n/g, '\n').trim();
  if (wajib && !hasil) throw new IsianSalah(`${nama} wajib diisi.`);
  if (hasil.length > maks) throw new IsianSalah(`${nama} terlalu panjang (maksimal ${maks} karakter).`);
  return hasil;
}

export function foto(v: unknown, nama: string, wajib = true): string {
  const hasil = teks(v, nama, 400, wajib);
  if (hasil && !isFotoSitus(hasil)) throw new IsianSalah(`${nama} tidak valid. Unggah ulang fotonya.`);
  return hasil;
}

export function tanggal(v: unknown, nama: string, wajib = true): string {
  const hasil = teks(v, nama, 10, wajib);
  if (!hasil) return '';
  const d = new Date(`${hasil}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(hasil) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== hasil) {
    throw new IsianSalah(`${nama} tidak valid.`);
  }
  return hasil;
}

/** Link https, atau halaman di website sendiri ("/faq") bila `internal`. */
function tautan(v: unknown, nama: string, { wajib = true, internal = false } = {}): string {
  const hasil = teks(v, nama, 500, wajib);
  if (!hasil || (internal && /^\/(?!\/)/.test(hasil))) return hasil;
  try {
    if (new URL(hasil).protocol === 'https:') return hasil;
  } catch {
    // jatuh ke pesan error di bawah
  }
  throw new IsianSalah(`${nama} harus berupa link yang diawali https://${internal ? ' atau /' : ''}`);
}

function angka(v: unknown, nama: string, min: number, maks: number): number {
  const n = typeof v === 'string' && v.trim() ? Number(v) : v;
  if (typeof n !== 'number' || !Number.isInteger(n) || n < min || n > maks) {
    throw new IsianSalah(`${nama} harus angka antara ${min.toLocaleString('id-ID')} dan ${maks.toLocaleString('id-ID')}.`);
  }
  return n;
}

export function daftar<T>(v: unknown, nama: string, maks: number, isi: (item: unknown, nomor: number) => T): T[] {
  if (!Array.isArray(v)) throw new IsianSalah(`${nama} tidak valid.`);
  if (v.length > maks) throw new IsianSalah(`${nama} maksimal ${maks}.`);
  return v.map((item, i) => isi(item, i + 1));
}

function id(v: unknown): string {
  return typeof v === 'string' && /^[\w-]{1,60}$/.test(v) ? v : crypto.randomUUID();
}

const PEMERIKSA: { [K in KunciKonten]: (v: unknown) => KontenCms[K] } = {
  pengaturan(v) {
    const o = objek(v, 'Pengaturan');
    const whatsapp = teks(o.whatsapp, 'Nomor WhatsApp', 25).replace(/[\s()-]/g, '');
    if (!POLA_WHATSAPP.test(whatsapp)) throw new IsianSalah('Nomor WhatsApp tidak valid. Contoh: 085692253516');
    const email = teks(o.email, 'Email', 100);
    if (!POLA_EMAIL.test(email)) throw new IsianSalah('Email tidak valid.');
    const instagram = teks(o.instagram, 'Instagram', 40).replace(/^@/, '');
    if (!/^[\w.]+$/.test(instagram)) throw new IsianSalah('Instagram cukup diisi nama akunnya, mis. ptqamsa001');
    const videoProfil = tautan(o.videoProfil, 'Video profil');
    if (!idVideoYoutube(videoProfil)) throw new IsianSalah('Video profil harus link video YouTube.');
    const tahunHijriah = teks(o.tahunHijriah, 'Tahun Hijriah', 9);
    if (!/^\d{4}-\d{4}$/.test(tahunHijriah)) throw new IsianSalah('Tahun Hijriah ditulis seperti 1449-1450.');
    const usiaMin = angka(o.usiaMin, 'Usia minimal', 5, 25);
    const usiaMax = angka(o.usiaMax, 'Usia maksimal', 5, 25);
    if (usiaMin > usiaMax) throw new IsianSalah('Usia minimal tidak boleh lebih besar dari usia maksimal.');
    const rupiah = (kolom: string, nama: string) => angka(o[kolom], nama, 0, 100_000_000);

    return {
      psbDibuka: o.psbDibuka === true,
      pesanTutup: teks(o.pesanTutup, 'Pesan saat ditutup', 300),
      tahunAjaran: angka(o.tahunAjaran, 'Tahun ajaran', 2024, 2100),
      tahunHijriah,
      usiaMin,
      usiaMax,
      bannerBeranda: foto(o.bannerBeranda, 'Banner beranda'),
      bannerPsb: foto(o.bannerPsb, 'Banner halaman pendaftaran'),
      biayaPendaftaran: rupiah('biayaPendaftaran', 'Biaya pendaftaran'),
      biayaPerlengkapan: rupiah('biayaPerlengkapan', 'Biaya perlengkapan'),
      biayaWakaf: rupiah('biayaWakaf', 'Wakaf pembangunan'),
      biayaSpp: rupiah('biayaSpp', 'SPP'),
      biayaMakan: rupiah('biayaMakan', 'Uang makan'),
      biayaLaundry: rupiah('biayaLaundry', 'Laundry'),
      whatsapp: nomorWaInternasional(whatsapp),
      email,
      instagram,
      youtube: tautan(o.youtube, 'YouTube'),
      facebook: tautan(o.facebook, 'Facebook'),
      alamat: teks(o.alamat, 'Alamat', 300),
      maps: tautan(o.maps, 'Link Google Maps'),
      videoProfil,
    };
  },

  pengumuman: (v) =>
    daftar(v, 'Pengumuman', 20, (item, n) => {
      const o = objek(item, `Pengumuman ${n}`);
      const mulai = tanggal(o.mulai, `Tanggal mulai pengumuman ${n}`);
      const selesai = tanggal(o.selesai, `Tanggal selesai pengumuman ${n}`, false);
      if (selesai && selesai < mulai) {
        throw new IsianSalah(`Pengumuman ${n}: tanggal selesai lebih awal dari tanggal mulai.`);
      }
      return {
        id: id(o.id),
        judul: teks(o.judul, `Judul pengumuman ${n}`, 120),
        isi: teks(o.isi, `Isi pengumuman ${n}`, 1000, false),
        tautan: tautan(o.tautan, `Link pengumuman ${n}`, { wajib: false, internal: true }),
        labelTautan: teks(o.labelTautan, `Tulisan tombol pengumuman ${n}`, 40, false),
        mulai,
        selesai,
      };
    }),

  galeri: (v) =>
    daftar(v, 'Foto galeri', 60, (item, n) => {
      const o = objek(item, `Foto ${n}`);
      return {
        id: id(o.id),
        foto: foto(o.foto, `Foto ${n}`),
        keterangan: teks(o.keterangan, `Keterangan foto ${n}`, 150, false),
      };
    }),

  ekskul: (v) =>
    daftar(v, 'Ekstrakurikuler', 30, (item, n) => {
      const o = objek(item, `Ekskul ${n}`);
      const nama = teks(o.nama, `Nama ekskul ${n}`, 60);
      return { id: id(o.id), nama, foto1: foto(o.foto1, `Foto utama ${nama}`), foto2: foto(o.foto2, `Foto kedua ${nama}`, false) };
    }),

  faq: (v) =>
    daftar(v, 'Kategori FAQ', 30, (item, n) => {
      const o = objek(item, `Kategori ${n}`);
      const category = teks(o.category, `Nama kategori ${n}`, 80);
      return {
        id: id(o.id),
        category,
        questions: daftar(o.questions, `Pertanyaan di ${category}`, 40, (tanya, m) => {
          const t = objek(tanya, `Pertanyaan ${m}`);
          const q = teks(t.q, `Pertanyaan ${m} di ${category}`, 200);
          const aBeranda = teks(t.aBeranda, `Jawaban singkat "${q}"`, 600, false);
          return {
            id: id(t.id),
            q,
            a: teks(t.a, `Jawaban "${q}"`, 3000),
            ...(t.beranda === true ? { beranda: true } : {}),
            ...(aBeranda ? { aBeranda } : {}),
          };
        }),
      };
    }),

  guru: (v) =>
    daftar(v, 'Guru', 100, (item, n) => {
      const o = objek(item, `Guru ${n}`);
      const nama = teks(o.nama, `Nama guru ${n}`, 100);
      return {
        id: id(o.id),
        nama,
        jenis: o.jenis === 'ustadzah' ? 'ustadzah' : 'ustadz',
        kelompok: teks(o.kelompok, `Kelompok ${nama}`, 60),
        jabatan: teks(o.jabatan, `Jabatan ${nama}`, 80),
        tugasLain: teks(o.tugasLain, `Tugas lain ${nama}`, 200, false),
        foto: foto(o.foto, `Foto ${nama}`, false),
        tanpaLatar: o.tanpaLatar === true,
      };
    }),
};

export function periksaKonten<K extends KunciKonten>(kunci: K, nilai: unknown): KontenCms[K] {
  return PEMERIKSA[kunci](nilai);
}
