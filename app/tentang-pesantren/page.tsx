import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import HeaderDecor from '@/components/HeaderDecor';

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
      <BackToTop />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 bg-gradient-to-br from-blue-800 to-blue-900">
        <HeaderDecor />
        <div className="parallax-isi relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ name: 'Tentang Pesantren', path: '/tentang-pesantren' }]} />
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Tentang Pesantren
          </h1>
          <p className="text-xl text-blue-100 text-center max-w-3xl mx-auto">
            Pesantren tahfidz dan tadabbur Al-Qur&apos;an putra-putri di Gadog, Bogor
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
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
            </div>
            <div>
              <Image
                src="/about-1.jpg"
                alt="Lingkungan Pesantren Tadabbur Al-Qur'an Amsa001 Gadog"
                width={600}
                height={400}
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>

          {/* Fakta singkat */}
          <div className="bg-blue-50 rounded-lg p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Data Singkat</h2>
            <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SEKILAS.map((item) => (
                <div key={item.label} className="bg-white rounded-lg p-5 shadow-sm">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-blue-600">{item.label}</dt>
                  <dd className="mt-1 text-lg font-semibold text-blue-900">{item.isi}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <Image
                src="/about-2.jpg"
                alt="Kegiatan belajar santri PTQ Amsa001"
                width={600}
                height={400}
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
        </div>
      </section>

      <Footer />
    </main>
  );
}
