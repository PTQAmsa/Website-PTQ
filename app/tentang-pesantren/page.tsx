import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import HeaderHalaman from '@/components/HeaderHalaman';

export const metadata: Metadata = {
  title: "Tentang Pesantren | PTQ Amsa001",
  description: "Profil PTQ Amsa001, pesantren tahfidz dan tadabbur putra-putri di Gadog, Bogor. Berdiri 2021, sekitar 80 santri, ijazah Mu'adalah diakui Kemenag.",
  alternates: { canonical: '/tentang-pesantren' },
};

// Ringkasan fakta. Perbarui jumlah santri setiap awal tahun ajaran.
const SEKILAS = [
  { label: 'Berdiri', isi: '2021' },
  { label: 'Santri', isi: 'Sekitar 80 santri putra dan putri' },
  { label: 'Jenjang', isi: 'Setingkat SMP/MTs sampai SMA/MA' },
  { label: 'Ijazah', isi: "Mu'adalah Mu'allimien, diakui Kemenag" },
  { label: 'Target hafalan', isi: '1 juz per tahun, dengan pemahaman makna' },
  { label: 'Lokasi', isi: 'Desa Gadog, Megamendung, Kabupaten Bogor' },
];

const FASILITAS = [
  'Asrama putra dan putri terpisah',
  'Makan 3 kali sehari dan laundry',
  'Lab komputer dan perpustakaan digital',
  'Gym dan fitness center',
  'Air minum pH 8+',
  'Listrik tenaga surya (PLTS)',
  'Lapangan bola, futsal, basket, dan voli',
  'Badminton, sepak takraw, dan tenis meja',
  'Gazebo penjengukan putra dan putri',
];

export default function TentangPesantren() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <HeaderHalaman judul="Tentang Pesantren" jejak={{ name: 'Tentang Pesantren', path: '/tentang-pesantren' }}>
        Pesantren tahfidz dan tadabbur Al-Qur&apos;an putra-putri di Gadog, Bogor
      </HeaderHalaman>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 mb-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Sekilas PTQ Amsa001</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Pesantren Tadabbur Al-Qur&apos;an (PTQ) Amsa001 berdiri pada tahun 2021 di Desa Gadog,
                Kecamatan Megamendung, Kabupaten Bogor, oleh KH. Drs. Aminullah Tsamud yang hingga kini
                menjadi pengasuh pesantren. Dari awal kami ingin santri tidak berhenti di
                hafalan. Mereka menghafal Al-Qur&apos;an, belajar memahami maknanya, lalu berusaha
                mengamalkannya dalam keseharian. Karena itulah kata &ldquo;tadabbur&rdquo; kami pakai
                sebagai nama.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Saat ini kami membina sekitar 80 santri putra dan putri, dengan asrama yang terpisah.
                Para asatidz tinggal di lingkungan pesantren, jadi santri didampingi siang dan malam.
                Lokasinya tidak jauh dari keluar tol Puncak Gadog, dengan udara sejuk khas kaki
                kawasan Puncak.
              </p>
              <Image
                src="/about-1.jpg"
                alt="Lingkungan Pesantren Tadabbur Al-Qur'an Amsa001 Gadog"
                width={3280}
                height={1845}
                sizes="(max-width: 1024px) 100vw, 700px"
                className="mt-8 rounded-lg shadow-xl w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-900">Data singkat</h2>
              <dl className="mt-4 divide-y divide-gray-300 border-y border-gray-300">
                {SEKILAS.map((item) => (
                  <div key={item.label} className="py-4">
                    <dt className="text-sm text-gray-600">{item.label}</dt>
                    <dd className="mt-0.5 text-lg font-semibold text-blue-900">{item.isi}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <Image
                src="/galeri/galeri-10.jpg"
                alt="Santri mengerjakan ujian di kelas"
                width={4160}
                height={2773}
                sizes="(max-width: 768px) 100vw, 600px"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Program Pendidikan</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Kurikulum kami memadukan kurikulum Mu&apos;adalah Mu&apos;allimien ala Gontor dengan
                Kurikulum Merdeka. Selain pelajaran agama, bahasa Arab, dan bahasa Inggris, santri tetap
                belajar Matematika, Biologi, Fisika, Geografi, dan pelajaran umum lainnya. Banyak materi
                dikerjakan dalam bentuk proyek, supaya santri terbiasa mencari tahu, berdiskusi, dan
                mempresentasikan hasil kerjanya.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Untuk Al-Qur&apos;an, target hafalan kami 1 juz per tahun. Angkanya memang tidak besar,
                karena kami ingin hafalan itu benar bacaannya, terjaga lewat murajaah, dan dipahami
                maknanya. Santri menyetor hafalan setiap hari kepada ustadz atau ustadzah, lalu
                mengulangnya bersama musyrif atau musyrifah sesuai jadwal.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Kehidupan di Asrama</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Santri tidak membawa HP atau gadget selama di pesantren, supaya waktunya habis untuk
                belajar, beribadah, dan bergaul dengan teman. Orang tua bisa menghubungi anak lewat
                telepon pesantren pada jadwal yang ditentukan, mengikuti kabar lewat grup WhatsApp wali
                santri, dan menjenguk minimal dua minggu sekali.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Di luar jam belajar ada ekstrakurikuler pramuka, hadrah, beladiri, panahan, khitobah
                (latihan pidato), science study club, serta olahraga futsal, basket, voli, dan
                badminton. Santri kami pernah mewakili Indonesia di World Moslem Student Jamboree dan
                meraih juara beladiri tingkat nasional.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Fasilitas</h2>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-gray-700">
                {FASILITAS.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-blue-600" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tautan ke Majelis Kyai dan Dewan Guru */}
          <div className="pt-14 text-center">
            <p className="text-gray-600">Kenali juga para kyai, ustadz, dan ustadzah yang membimbing santri.</p>
            <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/majelis-kyai"
                className="inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Lihat Majelis Kyai
              </Link>
              <Link
                href="/dewan-guru"
                className="inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Lihat Dewan Guru
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
