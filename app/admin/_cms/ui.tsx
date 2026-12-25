'use client';

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import type { KontenCms, KunciKonten } from '@/lib/cms/tipe';
import { kirimJson, pancingHalaman, unggahFoto } from './kirim';

// text-base di HP: iPhone memperbesar layar sendiri bila huruf kolom di bawah 16px
export const GAYA_INPUT =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-800 placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 sm:text-sm';

const GAYA_TOMBOL = {
  utama: 'bg-emerald-600 text-white hover:bg-emerald-700',
  garis: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
  bahaya: 'border border-red-200 bg-white text-red-600 hover:bg-red-50',
};

export function Tombol({
  gaya = 'garis',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { gaya?: keyof typeof GAYA_TOMBOL }) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${GAYA_TOMBOL[gaya]} ${className}`}
    />
  );
}

export function Kolom({ label, bantuan, children }: { label: string; bantuan?: ReactNode; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{label}</span>
      {children}
      {bantuan && <span className="mt-1 block text-xs text-gray-500">{bantuan}</span>}
    </label>
  );
}

export function KolomTeks({
  label,
  nilai,
  onUbah,
  bantuan,
  baris,
  ...props
}: {
  label: string;
  nilai: string;
  onUbah: (nilai: string) => void;
  bantuan?: ReactNode;
  /** Diisi = kolom beberapa baris. */
  baris?: number;
} & Pick<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'placeholder' | 'maxLength' | 'inputMode' | 'list'>) {
  const umum = {
    value: nilai,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onUbah(e.target.value),
    className: GAYA_INPUT,
  };
  return (
    <Kolom label={label} bantuan={bantuan}>
      {baris ? (
        <textarea {...umum} rows={baris} maxLength={props.maxLength} placeholder={props.placeholder} />
      ) : (
        <input type="text" {...props} {...umum} />
      )}
    </Kolom>
  );
}

export function Sakelar({ label, aktif, onUbah }: { label: string; aktif: boolean; onUbah: (aktif: boolean) => void }) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm font-medium text-gray-700">
      <input
        type="checkbox"
        checked={aktif}
        onChange={(e) => onUbah(e.target.checked)}
        className="h-5 w-5 shrink-0 accent-emerald-600"
      />
      {label}
    </label>
  );
}

export function Kartu({ judul, keterangan, children }: { judul: string; keterangan?: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6">
      <h2 className="font-semibold text-gray-800">{judul}</h2>
      {keterangan && <p className="mt-0.5 text-sm text-gray-500">{keterangan}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

// ── Foto ─────────────────────────────────────────────────────────────────────

/** Tombol pilih foto (galeri atau kamera HP) yang langsung mengunggah. */
export function TombolUnggah({
  label,
  banyak = false,
  onSelesai,
}: {
  label: string;
  banyak?: boolean;
  onSelesai: (foto: { url: string; tanpaLatar: boolean }) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [proses, setProses] = useState('');
  const [error, setError] = useState('');

  async function pilih(e: ChangeEvent<HTMLInputElement>) {
    const file = [...(e.target.files ?? [])];
    e.target.value = ''; // supaya file yang sama bisa dipilih lagi
    setError('');
    const gagal: string[] = [];
    for (const [i, f] of file.entries()) {
      setProses(file.length > 1 ? `Mengunggah ${i + 1} dari ${file.length}...` : 'Mengunggah...');
      try {
        onSelesai(await unggahFoto(f));
      } catch (err) {
        gagal.push(err instanceof Error ? err.message : 'Foto gagal diunggah.');
      }
    }
    setProses('');
    setError([...new Set(gagal)].join(' '));
  }

  return (
    <div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple={banyak} onChange={pilih} className="hidden" />
      <Tombol onClick={() => input.current?.click()} disabled={Boolean(proses)}>
        {proses || label}
      </Tombol>
      {error && (
        <p role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function KolomFoto({
  label,
  nilai,
  onUbah,
  bantuan,
  opsional = false,
  rasio = 'aspect-video',
}: {
  label: string;
  nilai: string;
  onUbah: (url: string, tanpaLatar: boolean) => void;
  bantuan?: string;
  opsional?: boolean;
  rasio?: string;
}) {
  return (
    <div>
      <p className="mb-1 text-sm font-medium text-gray-700">{label}</p>
      <div className="flex flex-wrap items-center gap-3">
        <div className={`w-36 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-100 ${rasio}`}>
          {nilai ? (
            // eslint-disable-next-line @next/next/no-img-element -- pratinjau kecil di admin
            <img src={nilai} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full items-center justify-center text-xs text-gray-400">Belum ada foto</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <TombolUnggah label={nilai ? 'Ganti foto' : 'Pilih foto'} onSelesai={(f) => onUbah(f.url, f.tanpaLatar)} />
          {opsional && nilai && <Tombol onClick={() => onUbah('', false)}>Hapus foto</Tombol>}
        </div>
      </div>
      {bantuan && <p className="mt-1 text-xs text-gray-500">{bantuan}</p>}
    </div>
  );
}

// ── Daftar yang bisa ditambah, dihapus, dan diurutkan ────────────────────────

/** Terbuka sendiri untuk isi yang baru ditambahkan. */
function Lipatan({ bukaAwal, children }: { bukaAwal: boolean; children: ReactNode }) {
  const [terbuka, setTerbuka] = useState(bukaAwal);
  return (
    <details open={terbuka} onToggle={(e) => setTerbuka(e.currentTarget.open)}>
      {children}
    </details>
  );
}

export function DaftarItem<T>({
  item,
  onUbah,
  judul,
  foto,
  kunci,
  children,
}: {
  item: T[];
  onUbah: (item: T[]) => void;
  judul: (item: T) => string;
  /** Foto kecil di samping judul. */
  foto?: (item: T) => string;
  kunci: (item: T) => string;
  children: (item: T, ubah: (perubahan: Partial<T>) => void) => ReactNode;
}) {
  function geser(i: number, arah: -1 | 1) {
    const baru = [...item];
    [baru[i], baru[i + arah]] = [baru[i + arah], baru[i]];
    onUbah(baru);
  }

  return (
    <ul className="space-y-3">
      {item.map((isi, i) => {
        const nama = judul(isi) || '(belum diisi)';
        return (
          <li key={kunci(isi)} className="rounded-xl border border-gray-200 bg-white">
            <Lipatan bukaAwal={!judul(isi)}>
              <summary className="flex cursor-pointer list-none items-center gap-3 p-3 [&::-webkit-details-marker]:hidden">
                {foto && (
                  <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                    {foto(isi) && (
                      // eslint-disable-next-line @next/next/no-img-element -- pratinjau kecil di admin
                      <img src={foto(isi)} alt="" loading="lazy" className="h-full w-full object-cover" />
                    )}
                  </span>
                )}
                <span className="min-w-0 flex-1 text-sm font-medium text-gray-800">{nama}</span>
                <span className="shrink-0 text-xs font-medium text-emerald-700">Ubah</span>
              </summary>
              <div className="space-y-4 border-t border-gray-100 p-4">
                {children(isi, (perubahan) => onUbah(item.map((x, j) => (j === i ? { ...x, ...perubahan } : x))))}
                <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                  <Tombol onClick={() => geser(i, -1)} disabled={i === 0} aria-label={`Naikkan ${nama}`}>
                    ↑ Naik
                  </Tombol>
                  <Tombol onClick={() => geser(i, 1)} disabled={i === item.length - 1} aria-label={`Turunkan ${nama}`}>
                    ↓ Turun
                  </Tombol>
                  <Tombol
                    gaya="bahaya"
                    className="ml-auto"
                    onClick={() => {
                      if (window.confirm(`Hapus "${nama}"?`)) onUbah(item.filter((_, j) => j !== i));
                    }}
                  >
                    Hapus
                  </Tombol>
                </div>
              </div>
            </Lipatan>
          </li>
        );
      })}
    </ul>
  );
}

// ── Simpan ───────────────────────────────────────────────────────────────────

/** Peringatan browser saat menutup halaman dengan perubahan yang belum disimpan. */
export function useJagaPerubahan(berubah: boolean) {
  useEffect(() => {
    if (!berubah) return;
    const tahan = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', tahan);
    return () => window.removeEventListener('beforeunload', tahan);
  }, [berubah]);
}

/** `lihat`: halaman website yang menampilkan isi ini. */
export function useKonten<K extends KunciKonten>(kunci: K, awal: KontenCms[K], versiAwal: number, lihat: string) {
  const [nilai, setNilai] = useState(awal);
  const [tersimpan, setTersimpan] = useState(awal);
  const [versi, setVersi] = useState(versiAwal);
  const [proses, setProses] = useState(false);
  const [pesan, setPesan] = useState<{ error: boolean; teks: string } | null>(null);
  const berubah = nilai !== tersimpan;
  useJagaPerubahan(berubah);

  async function simpan() {
    setProses(true);
    setPesan(null);
    try {
      const hasil = await kirimJson<{ versi: number; nilai: KontenCms[K] }>('/api/admin/konten', 'PUT', { kunci, nilai, versi });
      setNilai(hasil.nilai);
      setTersimpan(hasil.nilai);
      setVersi(hasil.versi);
      void pancingHalaman(lihat.split('#')[0]);
      setPesan({ error: false, teks: 'Tersimpan. Website diperbarui dalam beberapa detik.' });
    } catch (err) {
      setPesan({ error: true, teks: err instanceof Error ? err.message : 'Gagal menyimpan.' });
    } finally {
      setProses(false);
    }
  }

  return { nilai, setNilai, bilah: { berubah, proses, pesan, onSimpan: simpan, lihat } };
}

export function BilahSimpan({
  berubah,
  proses,
  pesan,
  onSimpan,
  lihat,
}: {
  berubah: boolean;
  proses: boolean;
  pesan: { error: boolean; teks: string } | null;
  onSimpan: () => void;
  lihat: string;
}) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-6 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className={`min-w-0 flex-1 text-sm ${pesan?.error ? 'text-red-600' : berubah ? 'text-amber-700' : 'text-emerald-700'}`}>
          {pesan?.error ? pesan.teks : berubah ? 'Ada perubahan yang belum disimpan.' : pesan?.teks}
        </p>
        <div className="flex gap-2">
          <a
            href={lihat}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm text-gray-600 hover:text-emerald-700"
          >
            Lihat website
          </a>
          <Tombol gaya="utama" onClick={onSimpan} disabled={proses || !berubah} className="px-6">
            {proses ? 'Menyimpan...' : 'Simpan'}
          </Tombol>
        </div>
      </div>
    </div>
  );
}
