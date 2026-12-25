'use client';

import IlustrasiGuru from '@/components/IlustrasiGuru';
import type { FaqItem } from '@/data/faqData';
import type { Guru } from '@/data/guru';
import { TAG_OTOMATIS } from '@/lib/cms/teks';
import type { Pengaturan } from '@/lib/cms/pengaturan';
import type { KontenCms, KunciKonten } from '@/lib/cms/tipe';
import { BilahSimpan, DaftarItem, Kartu, KolomFoto, KolomTeks, Sakelar, Tombol, TombolUnggah, useKonten } from './ui';

type PropsEditor<K extends KunciKonten> = { awal: KontenCms[K]; versi: number };

const BANTUAN_FORMAT = (
  <>
    Awali baris dengan &quot;- &quot; untuk daftar. Tautan ditulis [teks](https://alamat). Tag yang terisi otomatis:{' '}
    {TAG_OTOMATIS.map((t) => `${t.tag} = ${t.arti}`).join(', ')}.
  </>
);

// ── PSB & kontak ─────────────────────────────────────────────────────────────

function EditorPengaturan({ awal, versi }: PropsEditor<'pengaturan'>) {
  const { nilai, setNilai, bilah } = useKonten('pengaturan', awal, versi, '/pendaftaran-santri-baru');
  const ubah = (perubahan: Partial<Pengaturan>) => setNilai((lama) => ({ ...lama, ...perubahan }));

  type KolomAngka = { [K in keyof Pengaturan]: Pengaturan[K] extends number ? K : never }[keyof Pengaturan];
  type KolomKata = { [K in keyof Pengaturan]: Pengaturan[K] extends string ? K : never }[keyof Pengaturan];

  const angka = (kolom: KolomAngka, label: string, bantuan?: string) => (
    <KolomTeks
      label={label}
      nilai={nilai[kolom] ? String(nilai[kolom]) : ''}
      onUbah={(v) => ubah({ [kolom]: Number(v.replace(/\D/g, '').slice(0, 9)) })}
      inputMode="numeric"
      placeholder="0"
      bantuan={bantuan}
    />
  );
  const rupiah = (kolom: KolomAngka, label: string) => angka(kolom, label, `Rp ${nilai[kolom].toLocaleString('id-ID')}`);
  const kata = (kolom: KolomKata, label: string, bantuan?: string) => (
    <KolomTeks label={label} nilai={nilai[kolom]} onUbah={(v) => ubah({ [kolom]: v })} bantuan={bantuan} />
  );

  return (
    <>
      <div className="space-y-4">
        <Kartu judul="Pendaftaran santri baru">
          <Sakelar label="Formulir pendaftaran online dibuka" aktif={nilai.psbDibuka} onUbah={(v) => ubah({ psbDibuka: v })} />
          {!nilai.psbDibuka && (
            <KolomTeks label="Pesan saat ditutup" nilai={nilai.pesanTutup} onUbah={(v) => ubah({ pesanTutup: v })} baris={3} />
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {angka('tahunAjaran', 'Tahun ajaran (tahun mulai)', `Tampil sebagai ${nilai.tahunAjaran}-${nilai.tahunAjaran + 1}. Awalan nomor pendaftaran (PSB27-) tidak ikut berubah.`)}
            {kata('tahunHijriah', 'Tahun Hijriah', 'Contoh: 1449-1450')}
            {angka('usiaMin', 'Usia minimal')}
            {angka('usiaMax', 'Usia maksimal', `Dihitung per 1 Juli ${nilai.tahunAjaran}.`)}
          </div>
          <KolomFoto label="Banner di beranda" nilai={nilai.bannerBeranda} onUbah={(v) => ubah({ bannerBeranda: v })} bantuan="Gambar mendatar, lebar minimal 1200 px." />
          <KolomFoto label="Banner di halaman pendaftaran" nilai={nilai.bannerPsb} onUbah={(v) => ubah({ bannerPsb: v })} />
        </Kartu>

        <Kartu judul="Biaya" keterangan="Tampil di alur pendaftaran dan FAQ. Pendaftar lama tetap memakai biaya saat mereka mendaftar.">
          <div className="grid gap-4 sm:grid-cols-2">
            {rupiah('biayaPendaftaran', 'Biaya pendaftaran')}
            {rupiah('biayaPerlengkapan', 'Lemari, kasur, bantal, selimut, sprei')}
            {rupiah('biayaWakaf', 'Wakaf pembangunan')}
            {rupiah('biayaSpp', 'SPP per bulan')}
            {rupiah('biayaMakan', 'Makan per bulan')}
            {rupiah('biayaLaundry', 'Laundry per bulan')}
          </div>
        </Kartu>

        <Kartu judul="Kontak & media sosial" keterangan="Berlaku untuk semua tombol WhatsApp, kontak, dan footer.">
          <div className="grid gap-4 sm:grid-cols-2">
            <KolomTeks label="Nomor WhatsApp admin" nilai={nilai.whatsapp} onUbah={(v) => ubah({ whatsapp: v })} inputMode="tel" bantuan="Contoh: 085692253516" />
            {kata('email', 'Email')}
            {kata('instagram', 'Instagram', 'Nama akun saja, tanpa @')}
            {kata('youtube', 'Link kanal YouTube')}
            {kata('facebook', 'Link Facebook')}
            {kata('maps', 'Link Google Maps')}
          </div>
          <KolomTeks label="Alamat" nilai={nilai.alamat} onUbah={(v) => ubah({ alamat: v })} baris={3} />
          {kata('videoProfil', 'Video profil di beranda', 'Tempel link video YouTube.')}
        </Kartu>
      </div>
      <BilahSimpan {...bilah} />
    </>
  );
}

// ── Pengumuman ───────────────────────────────────────────────────────────────

function EditorPengumuman({ awal, versi, hariIni }: PropsEditor<'pengumuman'> & { hariIni: string }) {
  const { nilai, setNilai, bilah } = useKonten('pengumuman', awal, versi, '/');

  return (
    <>
      <p className="mb-4 text-sm text-gray-500">
        Tampil di beranda, tepat di atas banner PSB, sesuai tanggal mulai dan selesainya.
      </p>
      <DaftarItem item={nilai} onUbah={setNilai} kunci={(p) => p.id} judul={(p) => p.judul}>
        {(p, ubah) => (
          <>
            <KolomTeks label="Judul" nilai={p.judul} onUbah={(judul) => ubah({ judul })} maxLength={120} />
            <KolomTeks label="Isi" nilai={p.isi} onUbah={(isi) => ubah({ isi })} baris={4} bantuan={BANTUAN_FORMAT} />
            <div className="grid gap-4 sm:grid-cols-2">
              <KolomTeks label="Mulai tampil" type="date" nilai={p.mulai} onUbah={(mulai) => ubah({ mulai })} />
              <KolomTeks label="Selesai tampil" type="date" nilai={p.selesai} onUbah={(selesai) => ubah({ selesai })} bantuan="Kosongkan agar tampil terus." />
              <KolomTeks label="Link tombol (opsional)" nilai={p.tautan} onUbah={(tautan) => ubah({ tautan })} placeholder="/artikel atau https://..." />
              <KolomTeks label="Tulisan tombol" nilai={p.labelTautan} onUbah={(labelTautan) => ubah({ labelTautan })} placeholder="Selengkapnya" />
            </div>
          </>
        )}
      </DaftarItem>
      {nilai.length === 0 && <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">Belum ada pengumuman.</p>}
      <Tombol
        className="mt-4"
        onClick={() =>
          setNilai([{ id: crypto.randomUUID(), judul: '', isi: '', tautan: '', labelTautan: '', mulai: hariIni, selesai: '' }, ...nilai])
        }
      >
        + Tambah pengumuman
      </Tombol>
      <BilahSimpan {...bilah} />
    </>
  );
}

// ── Galeri & ekskul ──────────────────────────────────────────────────────────

function EditorGaleri({ awal, versi }: PropsEditor<'galeri'>) {
  const { nilai, setNilai, bilah } = useKonten('galeri', awal, versi, '/#facilities');

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-500">{nilai.length} foto. Separuh pertama tampil di baris atas, sisanya di baris bawah.</p>
        <TombolUnggah
          banyak
          label="+ Tambah foto"
          onSelesai={({ url }) => setNilai((lama) => [{ id: crypto.randomUUID(), foto: url, keterangan: '' }, ...lama])}
        />
      </div>
      <DaftarItem item={nilai} onUbah={setNilai} kunci={(f) => f.id} judul={(f) => f.keterangan || `Foto ${nilai.indexOf(f) + 1}`} foto={(f) => f.foto}>
        {(f, ubah) => (
          <>
            <KolomFoto label="Foto" nilai={f.foto} onUbah={(foto) => ubah({ foto })} />
            <KolomTeks
              label="Keterangan"
              nilai={f.keterangan}
              onUbah={(keterangan) => ubah({ keterangan })}
              maxLength={150}
              placeholder="Contoh: Santri setoran hafalan ba'da Subuh"
              bantuan="Dibaca Google dan pembaca layar. Tidak terlihat di foto."
            />
          </>
        )}
      </DaftarItem>
      <BilahSimpan {...bilah} />
    </>
  );
}

function EditorEkskul({ awal, versi }: PropsEditor<'ekskul'>) {
  const { nilai, setNilai, bilah } = useKonten('ekskul', awal, versi, '/#programs');

  return (
    <>
      <DaftarItem item={nilai} onUbah={setNilai} kunci={(e) => e.id} judul={(e) => e.nama} foto={(e) => e.foto1}>
        {(e, ubah) => (
          <>
            <KolomTeks label="Nama ekskul" nilai={e.nama} onUbah={(nama) => ubah({ nama })} maxLength={60} />
            <div className="flex flex-wrap gap-6">
              <KolomFoto label="Foto utama" nilai={e.foto1} onUbah={(foto1) => ubah({ foto1 })} rasio="aspect-square" />
              <KolomFoto label="Foto kedua" nilai={e.foto2} onUbah={(foto2) => ubah({ foto2 })} rasio="aspect-square" opsional bantuan="Muncul saat kursor diarahkan ke foto." />
            </div>
          </>
        )}
      </DaftarItem>
      <Tombol className="mt-4" onClick={() => setNilai([...nilai, { id: crypto.randomUUID(), nama: '', foto1: '', foto2: '' }])}>
        + Tambah ekskul
      </Tombol>
      <BilahSimpan {...bilah} />
    </>
  );
}

// ── FAQ ──────────────────────────────────────────────────────────────────────

function EditorFaq({ awal, versi }: PropsEditor<'faq'>) {
  const { nilai, setNilai, bilah } = useKonten('faq', awal, versi, '/faq');

  return (
    <>
      <p className="mb-4 text-sm text-gray-500">Buka satu kategori untuk mengubah pertanyaan di dalamnya.</p>
      <DaftarItem item={nilai} onUbah={setNilai} kunci={(k) => k.id ?? k.category} judul={(k) => k.category && `${k.category} (${k.questions.length})`}>
        {(k, ubah) => (
          <>
            <KolomTeks label="Nama kategori" nilai={k.category} onUbah={(category) => ubah({ category })} maxLength={80} />
            <div className="rounded-xl bg-gray-50 p-3">
              <DaftarItem item={k.questions} onUbah={(questions) => ubah({ questions })} kunci={(t) => t.id ?? t.q} judul={(t) => t.q}>
                {(t: FaqItem, ubahTanya) => (
                  <>
                    <KolomTeks label="Pertanyaan" nilai={t.q} onUbah={(q) => ubahTanya({ q })} maxLength={200} />
                    <KolomTeks label="Jawaban" nilai={t.a} onUbah={(a) => ubahTanya({ a })} baris={6} bantuan={BANTUAN_FORMAT} />
                    <Sakelar label="Tampilkan juga di beranda" aktif={t.beranda === true} onUbah={(beranda) => ubahTanya({ beranda })} />
                    {t.beranda && (
                      <KolomTeks
                        label="Jawaban singkat untuk beranda (opsional)"
                        nilai={t.aBeranda ?? ''}
                        onUbah={(aBeranda) => ubahTanya({ aBeranda })}
                        baris={3}
                      />
                    )}
                  </>
                )}
              </DaftarItem>
              <Tombol className="mt-3" onClick={() => ubah({ questions: [...k.questions, { id: crypto.randomUUID(), q: '', a: '' }] })}>
                + Tambah pertanyaan
              </Tombol>
            </div>
          </>
        )}
      </DaftarItem>
      <Tombol className="mt-4" onClick={() => setNilai([...nilai, { id: crypto.randomUUID(), category: '', questions: [] }])}>
        + Tambah kategori
      </Tombol>
      <BilahSimpan {...bilah} />
    </>
  );
}

// ── Guru ─────────────────────────────────────────────────────────────────────

const AVATAR: { jenis: Guru['jenis']; label: string; warna: string }[] = [
  { jenis: 'ustadz', label: 'Laki-laki (Ustadz)', warna: '#94a3b8' },
  { jenis: 'ustadzah', label: 'Perempuan (Ustadzah)', warna: '#0f766e' },
];

function PilihAvatar({ id, jenis, onUbah }: { id: string; jenis: Guru['jenis']; onUbah: (jenis: Guru['jenis']) => void }) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium text-gray-700">Avatar</legend>
      <div className="grid max-w-sm grid-cols-2 gap-3">
        {AVATAR.map((a) => (
          <label
            key={a.jenis}
            className="cursor-pointer rounded-xl border-2 border-gray-200 p-2 text-center text-sm font-medium text-gray-700 hover:border-emerald-300 has-checked:border-emerald-600 has-checked:bg-emerald-50 has-focus-visible:ring-2 has-focus-visible:ring-emerald-500"
          >
            <input type="radio" name={`avatar-${id}`} checked={jenis === a.jenis} onChange={() => onUbah(a.jenis)} className="sr-only" />
            <IlustrasiGuru jenis={a.jenis} warna={a.warna} className="mx-auto mb-1 h-24" />
            {a.label}
          </label>
        ))}
      </div>
      <p className="mt-1 text-xs text-gray-500">Tampil selama guru belum punya foto. Sekaligus menentukan sebutan Ustadz atau Ustadzah.</p>
    </fieldset>
  );
}

function EditorGuru({ awal, versi }: PropsEditor<'guru'>) {
  const { nilai, setNilai, bilah } = useKonten('guru', awal, versi, '/dewan-guru');
  const kelompok = [...new Set(nilai.map((g) => g.kelompok).filter(Boolean))];

  return (
    <>
      <p className="mb-4 text-sm text-gray-500">
        {nilai.length} guru. Guru dengan kelompok yang sama tampil bersama. Tanpa foto, yang tampil avatar.
      </p>
      <datalist id="kelompok-guru">
        {kelompok.map((k) => (
          <option key={k} value={k} />
        ))}
      </datalist>
      <DaftarItem item={nilai} onUbah={setNilai} kunci={(g) => g.id} judul={(g) => g.nama && `${g.nama} · ${g.jabatan}`} foto={(g) => g.foto}>
        {(g, ubah) => (
          <>
            <KolomTeks label="Nama dan gelar" nilai={g.nama} onUbah={(nama) => ubah({ nama })} maxLength={100} />
            <PilihAvatar id={g.id} jenis={g.jenis} onUbah={(jenis) => ubah({ jenis })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <KolomTeks label="Kelompok" nilai={g.kelompok} onUbah={(v) => ubah({ kelompok: v })} list="kelompok-guru" maxLength={60} bantuan="Pilih yang ada atau tulis kelompok baru." />
              <KolomTeks label="Jabatan utama" nilai={g.jabatan} onUbah={(jabatan) => ubah({ jabatan })} maxLength={80} />
              <KolomTeks label="Tugas lain (opsional)" nilai={g.tugasLain} onUbah={(tugasLain) => ubah({ tugasLain })} maxLength={200} bantuan="Pisahkan dengan koma." />
            </div>
            <KolomFoto
              label="Foto (opsional)"
              nilai={g.foto}
              onUbah={(foto, tanpaLatar) => ubah({ foto, tanpaLatar })}
              rasio="aspect-[4/5]"
              opsional
              bantuan="Setengah badan, wajah di tengah. Foto PNG yang latarnya sudah dihapus akan keluar sedikit dari bingkai."
            />
          </>
        )}
      </DaftarItem>
      <Tombol
        className="mt-4"
        onClick={() =>
          setNilai([
            ...nilai,
            { id: crypto.randomUUID(), nama: '', jenis: 'ustadz', kelompok: kelompok.at(-1) ?? '', jabatan: '', tugasLain: '', foto: '', tanpaLatar: false },
          ])
        }
      >
        + Tambah guru
      </Tombol>
      <BilahSimpan {...bilah} />
    </>
  );
}

/** Pilih editor sesuai jenis isi. */
export default function EditorKonten({
  kunci,
  nilai,
  versi,
  hariIni,
}: {
  kunci: KunciKonten;
  nilai: KontenCms[KunciKonten];
  versi: number;
  /** Tanggal WIB dari server. */
  hariIni: string;
}) {
  switch (kunci) {
    case 'pengaturan':
      return <EditorPengaturan awal={nilai as KontenCms['pengaturan']} versi={versi} />;
    case 'pengumuman':
      return <EditorPengumuman awal={nilai as KontenCms['pengumuman']} versi={versi} hariIni={hariIni} />;
    case 'galeri':
      return <EditorGaleri awal={nilai as KontenCms['galeri']} versi={versi} />;
    case 'ekskul':
      return <EditorEkskul awal={nilai as KontenCms['ekskul']} versi={versi} />;
    case 'faq':
      return <EditorFaq awal={nilai as KontenCms['faq']} versi={versi} />;
    case 'guru':
      return <EditorGuru awal={nilai as KontenCms['guru']} versi={versi} />;
  }
}
