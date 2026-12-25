import Image from 'next/image';
import type { Ekskul } from '@/lib/cms/tipe';
import Reveal from './Reveal';

const PROGRAM_LAIN = [
  {
    nama: 'Daurah',
    isi: "Santri mempelajari satu ilmu bersama satu guru khusus. Bidangnya tahsin Al-Qur'an, bahasa Arab, dan bahasa Inggris.",
  },
  {
    nama: 'Sistem project',
    isi: 'Pelajaran tatap muka digabung dengan tugas project, supaya santri terbiasa bekerja sama dalam kelompok.',
  },
];

export default function Programs({ ekskul: ekstrakurikuler }: { ekskul: Ekskul[] }) {
  return (
    <section id="programs" className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 grid items-center gap-10 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <Reveal className="relative mx-auto aspect-[3/4] w-full max-w-72 overflow-hidden rounded-t-full bg-blue-100 md:max-w-none">
            <Image
              src="/galeri/galeri-4.jpg"
              alt="Santri menyimak bacaan Al-Qur'an temannya"
              fill
              sizes="(max-width: 768px) 580px, 840px"
              className="object-cover object-[40%_50%]"
            />
          </Reveal>
          <div>
            <h2 className="text-4xl font-bold mb-4 text-blue-800">Program Pendidikan</h2>
            <div className="w-24 h-1 bg-yellow-400 mb-8"></div>
            <h3 className="text-2xl font-bold text-blue-800">Tahfidz Al-Qur&apos;an</h3>
            <p className="mt-2 text-lg leading-relaxed text-gray-700">
              Santri lebih dulu membaca Al-Qur&apos;an bin nadhr sampai lancar, fasih, dan sesuai kaidah tajwid. Setelah itu baru
              dilanjutkan dengan menghafal.
            </p>
            <dl className="mt-8 grid gap-6 border-t border-gray-200 pt-6 sm:grid-cols-2">
              {PROGRAM_LAIN.map((p) => (
                <div key={p.nama}>
                  <dt className="text-lg font-bold text-blue-800">{p.nama}</dt>
                  <dd className="mt-1 leading-relaxed text-gray-700">{p.isi}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <Reveal className="bg-blue-700 text-white p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold text-center mb-4">
            Ekstrakurikuler
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {ekstrakurikuler.map((ekskul, index) => (
              <Reveal key={ekskul.id} delay={(index % 5) * 100}>
                <div className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative aspect-square">
                    {/* Image 1 - Default */}
                    <Image
                      src={ekskul.foto1}
                      alt={`${ekskul.nama} 1`}
                      fill
                      className={`object-cover transition-opacity duration-500 ${ekskul.foto2 ? 'group-hover:opacity-0' : ''}`}
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                    {/* Image 2 - On Hover */}
                    {ekskul.foto2 && (
                      <Image
                        src={ekskul.foto2}
                        alt={`${ekskul.nama} 2`}
                        fill
                        className="object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                        sizes="(max-width: 768px) 50vw, 20vw"
                      />
                    )}
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/50 to-transparent"></div>
                  </div>
                  {/* Text */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                    <div className="text-sm font-bold text-white drop-shadow-lg">{ekskul.nama}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
