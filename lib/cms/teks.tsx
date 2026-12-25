import { Fragment, type ReactNode } from 'react';
import { formatRupiah } from '@/lib/config/psb';
import {
  rentangUsia,
  tahunAjaran,
  tampilWhatsApp,
  totalIuranBulanan,
  type Pengaturan,
} from '@/lib/cms/pengaturan';

/**
 * Format sederhana untuk jawaban FAQ & pengumuman, supaya admin tidak perlu HTML:
 *
 *   - baris diawali "- "       → daftar centang
 *   1. baris diawali angka     → daftar bernomor
 *   [teks](https://alamat)     → tautan
 *   {usia}, {whatsapp}, ...    → diisi otomatis dari Pengaturan
 *   {tabel_biaya}              → tabel rincian biaya
 */

const TABEL_BIAYA = '{tabel_biaya}';
const TAUTAN = /\[([^\]]+)\]\(((?:https?:\/\/|mailto:|\/)[^\s)]*)\)/g;

export const TAG_OTOMATIS: { tag: string; arti: string }[] = [
  { tag: '{usia}', arti: 'batas usia' },
  { tag: '{biaya_pendaftaran}', arti: 'biaya pendaftaran' },
  { tag: '{tahun_ajaran}', arti: 'tahun ajaran' },
  { tag: '{whatsapp}', arti: 'nomor WhatsApp admin' },
  { tag: TABEL_BIAYA, arti: 'tabel rincian biaya' },
];

function isiTag(teks: string, p: Pengaturan): string {
  return teks
    .replaceAll('{usia}', rentangUsia(p))
    .replaceAll('{biaya_pendaftaran}', formatRupiah(p.biayaPendaftaran))
    .replaceAll('{tahun_ajaran}', tahunAjaran(p, '/'))
    .replaceAll('{whatsapp}', tampilWhatsApp(p.whatsapp));
}

type Blok = { jenis: 'teks' | 'centang' | 'nomor'; baris: string[] };

function pecahBlok(teks: string): Blok[] {
  const blok: Blok[] = [];
  let paragrafBaru = true;
  for (const mentah of teks.split('\n')) {
    const baris = mentah.trim();
    if (!baris) {
      paragrafBaru = true;
      continue;
    }
    const jenis = baris.startsWith('- ') ? 'centang' : /^\d+\.\s/.test(baris) ? 'nomor' : 'teks';
    const isi = jenis === 'centang' ? baris.slice(2) : jenis === 'nomor' ? baris.replace(/^\d+\.\s+/, '') : baris;
    const terakhir = blok.at(-1);
    if (terakhir && terakhir.jenis === jenis && !(jenis === 'teks' && paragrafBaru)) terakhir.baris.push(isi);
    else blok.push({ jenis, baris: [isi] });
    paragrafBaru = false;
  }
  return blok;
}

function denganTautan(teks: string): ReactNode {
  const hasil: ReactNode[] = [];
  let posisi = 0;
  for (const m of teks.matchAll(TAUTAN)) {
    const luar = m[2].startsWith('http');
    hasil.push(
      teks.slice(posisi, m.index),
      <a
        key={m.index}
        href={m[2]}
        {...(luar ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="text-blue-600 underline hover:text-blue-800 font-medium"
      >
        {m[1]}
      </a>
    );
    posisi = m.index + m[0].length;
  }
  hasil.push(teks.slice(posisi));
  return hasil;
}

function TabelBiaya({ p }: { p: Pengaturan }) {
  const awal: [string, string, number][] = [
    ['1. Biaya Pendaftaran', '(bayar online/transfer atau langsung di pesantren)', p.biayaPendaftaran],
    ['2. Lemari, kasur, bantal, selimut dan sprei', '', p.biayaPerlengkapan],
    ['3. Wakaf Pembangunan', '(bisa dicicil 2x)', p.biayaWakaf],
  ];
  const bulanan: [string, number][] = [
    ['1. SPP', p.biayaSpp],
    ['2. Makan', p.biayaMakan],
    ['3. Laundry', p.biayaLaundry],
  ];

  return (
    <>
      <p className="font-semibold text-blue-900 mb-2">Pembiayaan Awal:</p>
      <table className="w-full text-sm mb-4">
        <tbody>
          {awal.map(([nama, catatan, jumlah]) => (
            <tr key={nama} className="border-b border-gray-100 last:border-0">
              <td className="py-1.5">
                {nama} {catatan && <span className="text-gray-500 font-normal">{catatan}</span>}
              </td>
              <td className="py-1.5 text-right font-semibold whitespace-nowrap">{formatRupiah(jumlah)},-</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="font-semibold text-blue-900 mb-2">Iuran Bulanan:</p>
      <table className="w-full text-sm">
        <tbody>
          {bulanan.map(([nama, jumlah]) => (
            <tr key={nama} className="border-b border-gray-100">
              <td className="py-1.5">{nama}</td>
              <td className="py-1.5 text-right whitespace-nowrap">{formatRupiah(jumlah)},-</td>
            </tr>
          ))}
          <tr className="bg-blue-50 rounded">
            <td className="py-2 font-bold text-blue-900">Total Iuran Bulanan</td>
            <td className="py-2 text-right font-bold text-blue-900 whitespace-nowrap">
              {formatRupiah(totalIuranBulanan(p))},-
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export function TeksCms({ teks, pengaturan }: { teks: string; pengaturan: Pengaturan }) {
  return pecahBlok(teks).map((blok, i) => {
    if (blok.jenis === 'teks') {
      const isi = blok.baris.join('\n');
      if (isi === TABEL_BIAYA) return <TabelBiaya key={i} p={pengaturan} />;
      return (
        <p key={i} className={i > 0 ? 'mt-2' : undefined}>
          {blok.baris.map((b, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              {denganTautan(isiTag(b, pengaturan))}
            </Fragment>
          ))}
        </p>
      );
    }
    const Daftar = blok.jenis === 'nomor' ? 'ol' : 'ul';
    return (
      <Daftar key={i} className={`mt-2 mb-2 space-y-1 ${blok.jenis === 'nomor' ? 'list-decimal list-inside' : 'list-none'}`}>
        {blok.baris.map((b, j) => (
          <li key={j}>
            {blok.jenis === 'centang' && '✓ '}
            {denganTautan(isiTag(b, pengaturan))}
          </li>
        ))}
      </Daftar>
    );
  });
}

/** Versi teks biasa (satu baris), untuk data FAQ Google, llms.txt, dan pencarian. */
export function teksPolos(teks: string, p: Pengaturan): string {
  const biaya =
    `Pembiayaan awal: biaya pendaftaran ${formatRupiah(p.biayaPendaftaran)} (bayar online/transfer atau langsung di pesantren), ` +
    `lemari, kasur, bantal, selimut dan sprei ${formatRupiah(p.biayaPerlengkapan)}, ` +
    `wakaf pembangunan ${formatRupiah(p.biayaWakaf)} (bisa dicicil 2x). ` +
    `Iuran bulanan: SPP ${formatRupiah(p.biayaSpp)}, makan ${formatRupiah(p.biayaMakan)}, laundry ${formatRupiah(p.biayaLaundry)}, ` +
    `total ${formatRupiah(totalIuranBulanan(p))} per bulan.`;

  const polos = pecahBlok(teks)
    .map(({ jenis, baris }) => (jenis === 'teks' ? baris.join(' ') : `${baris.join('; ')}.`))
    .join(' ')
    .replaceAll(TABEL_BIAYA, biaya)
    .replace(TAUTAN, '$1');
  return isiTag(polos, p);
}
