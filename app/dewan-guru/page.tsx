import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import HeaderHalaman from '@/components/HeaderHalaman';
import IlustrasiGuru from '@/components/IlustrasiGuru';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import type { Guru } from '@/data/guru';
import { ambilKonten } from '@/lib/cms/baca';

export const metadata: Metadata = {
  title: 'Dewan Guru | PTQ Amsa001',
  description:
    "Kenali ustadz dan ustadzah yang mengajar dan membimbing santri setiap hari di Pesantren Tadabbur Al-Qur'an Amsa001 Gadog, Bogor.",
  alternates: { canonical: '/dewan-guru' },
};

const WARNA_BINGKAI = ['#1e40af', '#facc15', '#60a5fa', '#bfdbfe', '#1e3a8a', '#fde68a', '#93c5fd'];
const WARNA_BAJU = {
  ustadz: ['#f1f5f9', '#cbd5e1', '#e7dcc4', '#94a3b8', '#5b7553', '#dbe4ef'],
  ustadzah: ['#0f766e', '#9d6b53', '#7c3f58', '#334155', '#4d7c5b'],
};

/** Kumpulkan guru per kelompok, urut sesuai kemunculan pertama di CMS. */
function perKelompok(guru: Guru[]): [string, Guru[]][] {
  const kelompok = new Map<string, Guru[]>();
  for (const g of guru) kelompok.set(g.kelompok, [...(kelompok.get(g.kelompok) ?? []), g]);
  return [...kelompok];
}

function KartuGuru({ guru, nomor }: { guru: Guru; nomor: number }) {
  const baju = WARNA_BAJU[guru.jenis];
  const sebutan = guru.jenis === 'ustadzah' ? 'Ustadzah' : 'Ustadz';

  return (
    <article className="group text-center">
      <div className="mihrab" style={{ '--warna-mihrab': WARNA_BINGKAI[nomor % WARNA_BINGKAI.length] } as CSSProperties}>
        {guru.foto && !guru.tanpaLatar ? (
          <div className="mihrab-foto">
            <Image
              src={guru.foto}
              alt={`${sebutan} ${guru.nama}`}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top"
            />
          </div>
        ) : (
          <div className="mihrab-figur">
            {guru.foto ? (
              <Image
                src={guru.foto}
                alt={`${sebutan} ${guru.nama}`}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="mihrab-gerak object-contain object-bottom"
              />
            ) : (
              <IlustrasiGuru
                jenis={guru.jenis}
                warna={baju[nomor % baju.length]}
                className="mihrab-gerak absolute bottom-0 left-0 w-full"
              />
            )}
          </div>
        )}
      </div>
      <h3 className="mt-4 text-base font-bold leading-snug text-blue-900 sm:text-lg">
        <span className="block text-sm font-medium text-gray-500">{sebutan}</span>
        {guru.nama}
      </h3>
      <p className="mt-1 font-semibold text-blue-700">{guru.jabatan}</p>
      {guru.tugasLain && <p className="mt-1 text-sm leading-relaxed text-gray-600">{guru.tugasLain}</p>}
    </article>
  );
}

export default async function DewanGuruPage() {
  const guru = await ambilKonten('guru');

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <HeaderHalaman judul="Dewan Guru" jejak={{ name: 'Dewan Guru', path: '/dewan-guru' }}>
        Ustadz dan ustadzah yang mengajar dan membimbing santri setiap hari
      </HeaderHalaman>

      {perKelompok(guru).map(([kelompok, anggota], urutan) => (
        <section key={kelompok} className="relative overflow-x-clip pt-14 pb-10 md:pt-20">
          <p aria-hidden="true" className={`nama-latar ${urutan % 2 === 1 ? 'nama-latar-balik' : ''}`}>
            {kelompok}
          </p>
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-16 text-2xl font-bold text-blue-900 md:mb-20 md:text-3xl">{kelompok}</h2>
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-16 sm:gap-x-8">
              {anggota.map((g, i) => (
                <li
                  key={g.id}
                  className="w-[calc(50%-0.5rem)] even:mt-10 even:-mb-10 sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)]"
                >
                  <Reveal delay={(i % 4) * 100}>
                    <KartuGuru guru={g} nomor={guru.indexOf(g)} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="px-4 pt-14 pb-20 text-center">
        <p className="text-gray-600">Pengasuh dan pimpinan pesantren ada di halaman Majelis Kyai.</p>
        <Link
          href="/majelis-kyai"
          className="mt-4 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Lihat Majelis Kyai
        </Link>
      </section>

      <Footer />
    </main>
  );
}
