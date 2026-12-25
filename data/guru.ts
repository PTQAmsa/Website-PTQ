export interface Guru {
  id: string;
  nama: string;
  jenis: 'ustadz' | 'ustadzah';
  /** Judul kelompok di halaman /dewan-guru. */
  kelompok: string;
  jabatan: string;
  /** Tugas lain, dipisah koma. Boleh kosong. */
  tugasLain: string;
  /** Kosong = tampil ilustrasi. */
  foto: string;
  /** Foto berlatar transparan ditampilkan keluar sedikit dari bingkai. */
  tanpaLatar: boolean;
}

/**
 * Isi bawaan halaman Dewan Guru, dicocokkan dari Struktur PTQ Amsa001 masa
 * khidmah 2026-2027 dan Data Profil Guru. Hanya nama & jabatan yang dimuat;
 * tanggal lahir dan nomor WhatsApp guru sengaja tidak disimpan di website.
 */
const KELOMPOK = {
  administrasi: 'Administrasi & Keuangan',
  pengajaran: "Al-Qur'an dan Pengajaran",
  pengasuhan: 'Pengasuhan & Kegiatan Santri',
};

function guru(
  id: string,
  nama: string,
  jenis: Guru['jenis'],
  kelompok: keyof typeof KELOMPOK,
  jabatan: string,
  tugasLain = ''
): Guru {
  return { id, nama, jenis, kelompok: KELOMPOK[kelompok], jabatan, tugasLain, foto: '', tanpaLatar: false };
}

export const GURU_BAWAAN: Guru[] = [
  guru('bezghy-nur', 'Bezghy Nur, B.Des.', 'ustadz', 'administrasi', 'Sekretaris', "JHQ (Tahfidz), Majelis A'wan, PSB"),
  guru('nur-ainabillah', 'Nur Ainabillah', 'ustadzah', 'administrasi', 'Sekretaris', 'Peribadatan Putri, Koperasi, Dapur'),
  guru('yuni-permatasari', 'Yuni Permatasari, M.Pd.', 'ustadzah', 'administrasi', 'Bendahara', 'Pengajaran'),
  guru('imron-bisri', 'Muhammad Imron Bisri, S.Pd.I', 'ustadz', 'administrasi', 'Operator Sekolah'),

  guru('raihan-ibnu-rusydi', 'Raihan Ibnu Rusydi', 'ustadz', 'pengajaran', 'Pengajaran', "Operator Sekolah, Majelis A'wan, Himpunan Walisantri"),
  guru('nana-suciana', 'Nana Suciana, S.Ag.', 'ustadzah', 'pengajaran', 'JHQ (Tahfidz)', 'Bahasa, PSB, Himpunan Walisantri, Penerimaan Tamu'),
  guru('naqib-hashief', 'Naqib Hashief, S. Tr. Ak., CAAT., CTT.', 'ustadz', 'pengajaran', 'Bahasa Putra', "Majelis A'wan, Koperasi"),
  guru('revina', 'Revina, S.Pd.', 'ustadzah', 'pengajaran', 'Bahasa Putri', 'Bendahara, Kebersihan & Kesehatan'),

  guru('achmad-alfarisi', 'Achmad Alfarisi', 'ustadz', 'pengasuhan', 'Keamanan Putra', 'Humas & Dokumentasi'),
  guru('rini-hidayah', 'Rini Hidayah, S.Ag.', 'ustadzah', 'pengasuhan', 'Keamanan Putri', 'Humas & Dokumentasi, Sarana & Prasarana'),
  guru('ilham-kurniawan', 'Ilham Kurniawan', 'ustadz', 'pengasuhan', 'Peribadatan Putra'),
  guru('andi-hismahilda', 'Andi Hismahilda, S.Pd.', 'ustadzah', 'pengasuhan', 'Kebersihan & Kesehatan Putri', 'Ekstrakurikuler Putri, PSB'),
  guru('azmi-najat-daraini', 'Azmi Najat Daraini', 'ustadz', 'pengasuhan', 'Peribadatan Putra', 'Koperasi, Dapur'),
  guru('arif-ainul-yaqin', 'Arif Ainul Yaqin', 'ustadz', 'pengasuhan', 'Kebersihan & Kesehatan Putra', 'Ekstrakurikuler, Sarana & Prasarana'),
  guru('ihsan-mujahidin', 'M. Ihsan Mujahidin', 'ustadz', 'pengasuhan', 'Ekstrakurikuler Putra', 'Himpunan Walisantri, Penerimaan Tamu'),
];
