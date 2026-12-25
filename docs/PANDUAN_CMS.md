# Panduan CMS

Panel admin: `https://www.ptqamsa.id/admin` (password sama dengan admin pendaftaran).

## Memasang (sekali saja)

1. Buka Supabase → SQL Editor.
2. Tempel seluruh isi `supabase/2026-12_cms.sql`, lalu Run.
3. Buka `/admin`. Bila tulisan "CMS belum bisa menyimpan" sudah hilang, CMS siap dipakai.

Website versi baru aman di-deploy sebelum SQL dijalankan. Selama tabelnya belum ada,
website memakai isi bawaan dari kode.

## Yang bisa diubah admin

| Menu | Isinya | Tampil di |
|---|---|---|
| Artikel | Tulis, jadwalkan, ubah, hapus | `/artikel` |
| Pengumuman | Kabar singkat dengan tanggal mulai dan selesai | Beranda, di atas banner PSB |
| Galeri | Foto kegiatan dan urutannya | Beranda |
| Ekstrakurikuler | Nama dan foto ekskul | Beranda |
| Tanya Jawab (FAQ) | Kategori, pertanyaan, jawaban | `/faq`, sebagian di beranda |
| Dewan Guru | Foto atau avatar (laki-laki/perempuan), nama, jabatan, kelompok | `/dewan-guru` |
| PSB & Kontak | Buka/tutup pendaftaran, tahun ajaran, usia, biaya, banner, WhatsApp, media sosial, alamat, video | Seluruh website |

Menu **Tes Bakat** hanya untuk dilihat: nama, WhatsApp, tiga bakat teratas, dan semua skor peserta `/tes-bakat`.
Hasil tes juga tetap terkirim ke Google Sheets. Peserta sebelum menu ini ada hanya tercatat di sana.

Perubahan tampil beberapa detik setelah disimpan. Kalau masih melihat versi lama, muat ulang sekali lagi.

## Hal yang perlu diketahui

- **Alamat artikel** tidak bisa diubah setelah disimpan, supaya link yang sudah tersebar tetap jalan.
- **Biaya pendaftaran** yang baru berlaku untuk pendaftar berikutnya. Pendaftar lama tetap memakai biaya saat mereka mendaftar.
- **Awalan nomor pendaftaran** (`PSB27-`) tidak ikut berubah saat tahun ajaran diganti. Caranya ada di `supabase/2026-11_no_pendaftaran.sql`.
- **Foto** dikecilkan otomatis sebelum diunggah. Foto guru berformat PNG yang latarnya sudah dihapus akan keluar sedikit dari bingkai.
- **Dua admin mengubah isi yang sama**: yang menyimpan belakangan diminta memuat ulang, jadi tidak ada perubahan yang tertimpa.

## Untuk pengembang

- Isi bawaan: `data/*.ts` dan `lib/cms/pengaturan.ts`. Setelah admin menyimpan satu jenis isi, versi kodenya tidak dipakai lagi.
- Artikel di `data/articles.ts` tetap tampil. Artikel CMS dengan slug yang sama menggantikannya (`lib/cms/artikel.ts`).
- Cache dan perilaku saat database mati dijelaskan di `lib/cms/baca.ts`.
