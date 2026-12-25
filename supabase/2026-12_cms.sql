-- CMS website: isi yang bisa diubah admin tanpa menyentuh kode.
-- Jalankan sekali di Supabase → SQL Editor. Aman dijalankan ulang.
--
-- Selama tabel ini kosong, website memakai isi bawaan dari kode (folder data/
-- dan lib/cms/). Isi yang disimpan admin menimpa isi bawaan.
-- Hanya server (service_role) yang bisa membaca & menulis tabelnya.

-- Isi berbentuk satu dokumen: pengaturan, pengumuman, galeri, ekskul, faq, guru
create table if not exists public.konten_situs (
  kunci text primary key,
  nilai jsonb not null,
  versi integer not null default 1, -- mencegah dua admin saling menimpa
  updated_at timestamptz not null default now()
);

create table if not exists public.artikel (
  slug text primary key,
  judul text not null,
  ringkasan text not null default '',
  isi text not null default '',
  foto text not null default '',
  galeri jsonb not null default '[]'::jsonb,
  penulis text not null default '',
  kategori text not null default '',
  tag jsonb not null default '[]'::jsonb,
  tanggal_terbit date not null,
  jam_terbit text,
  direvisi_pada date,
  -- 'dihapus' dipakai untuk menyembunyikan artikel lama yang masih ada di kode
  status text not null default 'draf' check (status in ('draf', 'terbit', 'dihapus')),
  versi integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Peserta Tes Bakat (/tes-bakat), tampil di /admin/tes-bakat
create table if not exists public.hasil_tes_bakat (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  whatsapp text not null,
  top1 text,
  top2 text,
  top3 text,
  skor text not null,
  created_at timestamptz not null default now()
);
create index if not exists hasil_tes_bakat_created_at_idx on public.hasil_tes_bakat (created_at desc);

alter table public.hasil_tes_bakat enable row level security;
revoke all on table public.hasil_tes_bakat from anon, authenticated;
grant select, insert, update, delete on table public.hasil_tes_bakat to service_role;

alter table public.konten_situs enable row level security;
alter table public.artikel enable row level security;
revoke all on table public.konten_situs, public.artikel from anon, authenticated;
grant select, insert, update, delete on table public.konten_situs, public.artikel to service_role;

-- Foto website (galeri, artikel, guru). Bucket publik karena fotonya memang
-- tampil di website. Tanpa policy untuk anon, jadi hanya server yang bisa mengunggah.
-- Dokumen pendaftar tetap di bucket private 'dokumen-santri'.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media-situs', 'media-situs', true, 4194304, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
