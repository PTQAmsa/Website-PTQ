'use client';

import { useState } from 'react';
import { KATEGORI_ARTIKEL, buatSlug, formatArticleDate, isPublished } from '@/lib/articles';
import type { ArtikelCms, StatusArtikel } from '@/lib/cms/artikel';
import { kirimJson, pancingHalaman } from '../_cms/kirim';
import { GAYA_INPUT, Kartu, Kolom, KolomFoto, KolomTeks, Tombol, TombolUnggah, useJagaPerubahan } from '../_cms/ui';
import EditorTeks from './EditorTeks';

type Isian = Omit<ArtikelCms, 'id' | 'versi' | 'updatedAt'>;

export default function EditorArtikel({
  awal,
  versi: versiAwal,
  baru,
  penulis,
}: {
  awal: Isian;
  versi: number;
  /** true = artikel belum pernah disimpan. */
  baru: boolean;
  /** Saran nama penulis. */
  penulis: string[];
}) {
  const [isian, setIsian] = useState(awal);
  const [teksTag, setTeksTag] = useState(awal.tags.join(', '));
  const [slugLama, setSlugLama] = useState<string | null>(baru ? null : awal.slug);
  const [slugManual, setSlugManual] = useState(false);
  const [versi, setVersi] = useState(versiAwal);
  const [berubah, setBerubah] = useState(false);
  const [proses, setProses] = useState(false);
  const [pesan, setPesan] = useState<{ error: boolean; teks: string } | null>(null);
  useJagaPerubahan(berubah);

  function ubah(perubahan: Partial<Isian>) {
    setIsian((lama) => ({ ...lama, ...perubahan }));
    setBerubah(true);
  }

  const terjadwal = !isPublished({ publishedAt: isian.publishedAt || '9999-12-31', publishedTime: isian.publishedTime || undefined });
  const sudahTerbit = slugLama !== null && isian.status === 'terbit';

  async function simpan(status: StatusArtikel) {
    setProses(true);
    setPesan(null);
    try {
      const artikel = { ...isian, status, tags: teksTag.split(',').map((t) => t.trim()).filter(Boolean) };
      const hasil = await kirimJson<{ versi: number }>('/api/admin/artikel', 'PUT', { artikel, slugLama, versi });
      setVersi(hasil.versi);
      setIsian((lama) => ({ ...lama, status }));
      setBerubah(false);
      void pancingHalaman('/artikel', `/artikel/${isian.slug}`);
      if (slugLama === null) {
        setSlugLama(isian.slug);
        // Muat ulang halaman setelah ini membuka artikel yang sama, bukan formulir kosong
        window.history.replaceState(null, '', `/admin/artikel/${isian.slug}/ubah`);
      }
      setPesan({
        error: false,
        teks:
          status === 'draf'
            ? 'Draf tersimpan. Belum terlihat pengunjung.'
            : terjadwal
              ? `Terjadwal terbit ${formatArticleDate(isian.publishedAt)}${isian.publishedTime ? ` pukul ${isian.publishedTime} WIB` : ''}.`
              : 'Tersimpan. Tampil di website dalam beberapa detik.',
      });
    } catch (err) {
      setPesan({ error: true, teks: err instanceof Error ? err.message : 'Gagal menyimpan.' });
    } finally {
      setProses(false);
    }
  }

  async function hapus() {
    if (!window.confirm(`Hapus artikel "${isian.title}"? Halamannya tidak akan bisa dibuka lagi.`)) return;
    setProses(true);
    try {
      await kirimJson(`/api/admin/artikel?slug=${encodeURIComponent(slugLama!)}`, 'DELETE', undefined);
      await pancingHalaman('/artikel', `/artikel/${slugLama}`);
      setBerubah(false);
      // Tunggu peringatan "belum disimpan" dilepas dulu
      setTimeout(() => window.location.assign('/admin/artikel'), 0);
    } catch (err) {
      setPesan({ error: true, teks: err instanceof Error ? err.message : 'Gagal menghapus.' });
      setProses(false);
    }
  }

  return (
    <>
      <div className="space-y-4">
        <Kartu judul="Tulisan">
          <KolomTeks
            label="Judul"
            nilai={isian.title}
            onUbah={(title) => ubah({ title, ...(slugLama === null && !slugManual ? { slug: buatSlug(title) } : {}) })}
            maxLength={150}
            bantuan="Sebaiknya di bawah 60 karakter supaya tidak terpotong di Google."
          />
          <KolomTeks
            label="Ringkasan"
            nilai={isian.excerpt}
            onUbah={(excerpt) => ubah({ excerpt })}
            baris={3}
            maxLength={400}
            bantuan="2 kalimat. Tampil di daftar artikel dan hasil Google."
          />
          <div>
            <p className="mb-1 text-sm font-medium text-gray-700">Isi artikel</p>
            <EditorTeks awal={awal.content} onUbah={(content) => ubah({ content })} />
          </div>
        </Kartu>

        <Kartu judul="Foto">
          <KolomFoto label="Foto utama" nilai={isian.image} onUbah={(image) => ubah({ image })} bantuan="Mendatar (16:9). Ukurannya dikecilkan otomatis." />
          <div>
            <p className="mb-1 text-sm font-medium text-gray-700">Foto tambahan (opsional)</p>
            <p className="mb-2 text-xs text-gray-500">Bila diisi, foto utama menjadi galeri yang bisa digeser.</p>
            {isian.gallery && isian.gallery.length > 0 && (
              <ul className="mb-3 flex flex-wrap gap-3">
                {isian.gallery.map((url, i) => (
                  <li key={url} className="w-28">
                    {/* eslint-disable-next-line @next/next/no-img-element -- pratinjau kecil di admin */}
                    <img src={url} alt={`Foto tambahan ${i + 1}`} className="aspect-video w-full rounded-lg object-cover" />
                    <button
                      type="button"
                      onClick={() => ubah({ gallery: isian.gallery?.filter((u) => u !== url) })}
                      className="min-h-10 w-full text-sm text-red-600"
                    >
                      Hapus
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <TombolUnggah
              banyak
              label="+ Tambah foto"
              onSelesai={({ url }) => {
                setIsian((lama) => ({ ...lama, gallery: [...(lama.gallery ?? []), url] }));
                setBerubah(true);
              }}
            />
          </div>
        </Kartu>

        <Kartu judul="Penerbitan">
          <div className="grid gap-4 sm:grid-cols-2">
            <KolomTeks label="Tanggal terbit" type="date" nilai={isian.publishedAt} onUbah={(publishedAt) => ubah({ publishedAt })} />
            <KolomTeks
              label="Jam terbit (WIB, opsional)"
              type="time"
              nilai={isian.publishedTime ?? ''}
              onUbah={(publishedTime) => ubah({ publishedTime })}
              bantuan="Artikel terjadwal tampil paling lambat 1 jam setelah jam ini."
            />
            <Kolom label="Kategori">
              <select value={isian.category} onChange={(e) => ubah({ category: e.target.value })} className={GAYA_INPUT}>
                <option value="">Pilih kategori</option>
                {KATEGORI_ARTIKEL.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </Kolom>
            <KolomTeks label="Penulis" nilai={isian.author} onUbah={(author) => ubah({ author })} list="daftar-penulis" maxLength={60} />
          </div>
          <datalist id="daftar-penulis">
            {penulis.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
          <KolomTeks
            label="Tag"
            nilai={teksTag}
            onUbah={(v) => {
              setTeksTag(v);
              setBerubah(true);
            }}
            placeholder="tahfidz, kegiatan pesantren"
            bantuan="3 sampai 5 tag, pisahkan dengan koma."
          />
          {slugLama === null ? (
            <KolomTeks
              label="Alamat artikel"
              nilai={isian.slug}
              onUbah={(v) => {
                setSlugManual(true);
                ubah({ slug: v.toLowerCase().replace(/\s+/g, '-') });
              }}
              bantuan={`www.ptqamsa.id/artikel/${isian.slug || '...'} (tidak bisa diubah setelah disimpan)`}
            />
          ) : (
            <p className="break-all text-sm text-gray-500">Alamat: www.ptqamsa.id/artikel/{slugLama}</p>
          )}
        </Kartu>

        {slugLama !== null && (
          <div className="flex flex-wrap gap-2">
            {sudahTerbit && (
              <Tombol onClick={() => simpan('draf')} disabled={proses}>
                Tarik jadi draf
              </Tombol>
            )}
            <Tombol gaya="bahaya" onClick={hapus} disabled={proses}>
              Hapus artikel
            </Tombol>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 z-20 -mx-4 mt-6 border-t border-gray-200 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p role="status" className={`min-w-0 basis-full text-sm sm:flex-1 sm:basis-auto ${pesan?.error ? 'text-red-600' : berubah ? 'text-amber-700' : 'text-emerald-700'}`}>
            {pesan?.error ? pesan.teks : berubah ? 'Ada perubahan yang belum disimpan.' : pesan?.teks}
          </p>
          <div className="flex flex-1 justify-end gap-2 sm:flex-none">
            {slugLama !== null && !berubah && (
              <a
                href={`/admin/artikel/${slugLama}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm text-gray-600 hover:text-emerald-700"
              >
                Pratinjau
              </a>
            )}
            {!sudahTerbit && (
              <Tombol onClick={() => simpan('draf')} disabled={proses}>
                Simpan draf
              </Tombol>
            )}
            <Tombol gaya="utama" onClick={() => simpan('terbit')} disabled={proses || (sudahTerbit && !berubah)}>
              {proses ? 'Menyimpan...' : sudahTerbit ? 'Simpan perubahan' : terjadwal ? 'Jadwalkan' : 'Terbitkan'}
            </Tombol>
          </div>
        </div>
      </div>
    </>
  );
}
