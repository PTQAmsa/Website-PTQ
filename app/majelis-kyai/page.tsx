import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import HeaderHalaman from '@/components/HeaderHalaman';

export const metadata: Metadata = {
  title: "Majelis Kyai | PTQ Amsa001",
  description: "Kenali para kyai pengasuh dan pembimbing santri di Pesantren Tadabbur Al-Qur'an Amsa001 Gadog, Megamendung, Bogor.",
  alternates: { canonical: '/majelis-kyai' },
};

const PENDAMPING = [
  {
    foto: '/kyai/kyai-zubaidi.jpg',
    skala: 'scale-125',
    nama: 'KH. Drs. Zubaidi, MM.',
    jabatan: 'Kepala Sekolah',
    isi: 'Memimpin pendidikan formal di pesantren, menggabungkan kurikulum nasional dan nilai-nilai keislaman secara seimbang.',
  },
  {
    foto: '/kyai/kyai-ahmadie.jpg',
    skala: '',
    nama: 'KH. Drs. Ahmadie Thaha, M.Si.',
    jabatan: 'Direktur Pesantren',
    isi: 'Mengelola operasional dan pengembangan pesantren sesuai visi dan misi yang telah ditetapkan.',
  },
];

export default function MajelisKyai() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <HeaderHalaman judul="Majelis Kyai" jejak={{ name: 'Majelis Kyai', path: '/majelis-kyai' }}>
        Para kyai yang memimpin pesantren dan membimbing santri
      </HeaderHalaman>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Pendiri tampil paling besar karena beliau pengasuh utama */}
          <article className="grid items-center gap-8 md:grid-cols-[20rem_1fr] md:gap-14">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-72 overflow-hidden rounded-t-full bg-blue-100 md:max-w-none">
              <Image
                src="/kyai/kyai-aminullah-2026.jpg"
                alt="KH. Drs. Aminullah Tsamud"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 288px, 320px"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-blue-900">KH. Drs. Aminullah Tsamud</h2>
              <p className="mt-2 text-lg font-semibold text-blue-700">Pengasuh & Pendiri</p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-700">
                {/* Perbarui jumlah santri setiap awal tahun ajaran */}
                Beliau mendirikan pesantren ini pada 2021 di Desa Gadog. Sekarang ada sekitar 80 santri putra dan putri yang
                beliau asuh.
              </p>
            </div>
          </article>

          <div className="mt-14 mb-16 grid gap-10 border-t border-gray-300 pt-12 md:grid-cols-2">
            {PENDAMPING.map((k) => (
              <article key={k.nama} className="grid grid-cols-[7rem_1fr] items-start gap-5 sm:grid-cols-[10rem_1fr]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-blue-100">
                  <Image src={k.foto} alt={k.nama} fill className={`object-cover ${k.skala}`} sizes="160px" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold leading-snug text-blue-900">{k.nama}</h2>
                  <p className="mt-1 font-semibold text-blue-700">{k.jabatan}</p>
                  <p className="mt-3 leading-relaxed text-gray-700">{k.isi}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Komitmen */}
          <div className="bg-gradient-to-r from-blue-800 to-blue-950 rounded-lg p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-6 text-center">Komitmen Kami</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="flex items-start gap-4">
                <div className="bg-yellow-400 text-blue-900 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  ✓
                </div>
                <p className="leading-relaxed">
                  Membimbing santri dengan penuh kasih sayang dan kesabaran
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-yellow-400 text-blue-900 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  ✓
                </div>
                <p className="leading-relaxed">
                  Menjadi teladan dalam berakhlak dan beribadah
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-yellow-400 text-blue-900 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  ✓
                </div>
                <p className="leading-relaxed">
                  Mengembangkan metode pembelajaran yang efektif
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-yellow-400 text-blue-900 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  ✓
                </div>
                <p className="leading-relaxed">
                  Memperhatikan perkembangan setiap santri secara individual
                </p>
              </div>
            </div>
          </div>

          {/* Tautan ke Dewan Guru */}
          <div className="pt-14 text-center">
            <p className="text-gray-600">Ustadz dan ustadzah yang mengajar santri setiap hari ada di halaman Dewan Guru.</p>
            <Link
              href="/dewan-guru"
              className="mt-4 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Lihat Dewan Guru
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
