'use client';

import { useState } from 'react';
import { usePengaturan } from '@/components/PengaturanProvider';
import { URL_FORMULIR_PENDAFTARAN, formatRupiah } from '@/lib/config/psb';
import type { Pengaturan } from '@/lib/cms/pengaturan';
import Reveal from './Reveal';

type Mode = 'online' | 'offline';

const teksBiaya = (p: Pengaturan) =>
  `Membayar formulir pendaftaran ${formatRupiah(p.biayaPendaftaran)}, bisa secara online (transfer) maupun offline (langsung di pesantren). Info pembayaran dikirim admin via WhatsApp`;

const stepsOnline = (p: Pengaturan) => [
  {
    number: 1,
    title: 'Daftar Online',
    description: (
      <>
        Isi{' '}
        <a
          href={URL_FORMULIR_PENDAFTARAN}
          className="text-blue-600 underline hover:text-blue-800 font-medium"
        >
          formulir pendaftaran online
        </a>{' '}
        singkat (±2 menit)
      </>
    ),
  },
  {
    number: 2,
    title: 'Biaya Pendaftaran',
    description: teksBiaya(p),
  },
  {
    number: 3,
    title: 'Lengkapi Data',
    description: 'Admin menghubungi via WhatsApp dan mengirim link untuk melengkapi data serta mengunggah dokumen',
  },
  {
    number: 4,
    title: 'Tes Masuk (Online/Offline)',
    description:
      'Calon santri akan dites: membaca Al-Qur\'an, tes akademik dasar, dan tes psikologi (Multiple Intelligence)',
  },
  {
    number: 5,
    title: 'Santri Diterima',
    description: 'Selamat! Ananda telah diterima untuk mondok di PTQ Amsa',
  },
];

const stepsOffline = (p: Pengaturan) => [
  {
    number: 1,
    title: 'Datang ke Pesantren',
    description: (
      <>
        Kami berlokasi di{' '}
        <a
          href={p.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline hover:text-blue-800 font-medium"
        >
          sini
        </a>
      </>
    ),
  },
  {
    number: 2,
    title: 'Biaya Pendaftaran',
    description: teksBiaya(p),
  },
  {
    number: 3,
    title: 'Verifikasi',
    description: 'Tim kami akan memverifikasi data Anda',
  },
  {
    number: 4,
    title: 'Tes Masuk (Online/Offline)',
    description:
      'Calon santri akan dites: membaca Al-Qur\'an, tes akademik dasar, dan tes psikologi (Multiple Intelligence)',
  },
  {
    number: 5,
    title: 'Santri Diterima',
    description: 'Selamat! Ananda telah diterima untuk mondok di PTQ Amsa',
  },
];

export default function AlurPendaftaran({ hideCTA = false }: { hideCTA?: boolean }) {
  const [mode, setMode] = useState<Mode>('online');
  const pengaturan = usePengaturan();
  const steps = (mode === 'online' ? stepsOnline : stepsOffline)(pengaturan);

  return (
    <section className="py-10 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 mb-4 text-center">Alur Pendaftaran</h2>
        {/* Toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-full bg-white border border-blue-200 shadow-sm p-1">
            <button
              onClick={() => setMode('online')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                mode === 'online'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-blue-700 hover:bg-blue-50'
              }`}
            >
              🌐 Online
            </button>
            <button
              onClick={() => setMode('offline')}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                mode === 'offline'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-blue-700 hover:bg-blue-50'
              }`}
            >
              📍 Offline
            </button>
          </div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Desktop: horizontal connector */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-blue-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
            {steps.map((step, i) => (
              // key per mode: saat pindah Online/Offline langkah dipasang ulang dan muncul lagi berurutan
              <Reveal key={`${mode}-${step.number}`} delay={i * 150} className="flex flex-col items-center text-center">
                <div className="bg-yellow-400 text-blue-900 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-2xl font-bold shadow-md">
                  {step.number}
                </div>
                <h3 className="font-semibold text-blue-900 mb-2 text-sm leading-tight">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {!hideCTA && (
        <div className="mt-8 text-center">
          <a
            href={URL_FORMULIR_PENDAFTARAN}
            className="inline-block bg-blue-600 text-white px-10 py-3 rounded-full font-bold hover:bg-blue-700 transition shadow-md"
          >
            Isi Formulir Pendaftaran
          </a>
        </div>
        )}
      </div>
    </section>
  );
}
