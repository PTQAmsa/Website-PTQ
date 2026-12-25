'use client';

import { useState } from 'react';
import { linkWhatsApp } from '@/lib/psb/pilihan';
import { GAYA_INPUT } from '../_cms/ui';

export interface PesertaTes {
  id: string;
  nama: string;
  whatsapp: string;
  top1: string | null;
  top2: string | null;
  top3: string | null;
  /** "Linguistik: 4, Logika: 3, ..." */
  skor: string;
  created_at: string;
}

function tanggal(iso: string) {
  return new Date(iso).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  });
}

export default function DaftarPeserta({ peserta }: { peserta: PesertaTes[] }) {
  const [cari, setCari] = useState('');
  const kata = cari.trim().toLowerCase();
  const tampil = peserta.filter((p) => p.nama.toLowerCase().includes(kata) || p.whatsapp.includes(kata));

  return (
    <>
      <input
        type="search"
        value={cari}
        onChange={(e) => setCari(e.target.value)}
        placeholder="Cari nama atau nomor WhatsApp"
        aria-label="Cari peserta"
        className={GAYA_INPUT}
      />
      {tampil.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
          {peserta.length === 0 ? 'Belum ada yang mengisi tes.' : 'Tidak ada peserta yang cocok.'}
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
          {tampil.map((p) => (
            <li key={p.id} className="p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="min-w-0 break-words font-semibold text-gray-800">{p.nama}</p>
                <p className="text-xs text-gray-500">{tanggal(p.created_at)}</p>
              </div>
              <a
                href={linkWhatsApp(p.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-8 items-center text-sm font-medium text-emerald-700 hover:underline"
              >
                WhatsApp {p.whatsapp}
              </a>
              <ol className="mt-1 flex flex-wrap gap-2">
                {[p.top1, p.top2, p.top3].filter(Boolean).map((bakat, i) => (
                  <li key={bakat} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">
                    {i + 1}. {bakat}
                  </li>
                ))}
              </ol>
              <details className="mt-2 text-sm text-gray-600">
                <summary className="cursor-pointer py-1 text-gray-500 hover:text-gray-700">Semua skor (1 sampai 4)</summary>
                <p className="mt-1 leading-relaxed">{p.skor}</p>
              </details>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
