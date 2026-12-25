import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeaderHalaman from '@/components/HeaderHalaman';
import AlurPendaftaran from '@/components/AlurPendaftaran';
import PSBBanner from '@/components/PSBBanner';
import RegistrationForm from '@/components/RegistrationForm';
import type { Metadata } from 'next';
import { ambilPengaturan } from '@/lib/cms/baca';
import { rentangUsia, tahunAjaran, tahunAjaranLengkap, tampilWhatsApp } from '@/lib/cms/pengaturan';
import { linkWhatsApp } from '@/lib/psb/pilihan';

export async function generateMetadata(): Promise<Metadata> {
  const tahun = tahunAjaran(await ambilPengaturan(), '/');
  return {
    title: `Pendaftaran Santri Baru ${tahun} | PTQ Amsa001`,
    description: `Daftar santri baru PTQ Amsa001 Gadog, Bogor, tahun ajaran ${tahun}: syarat, dokumen, alur pendaftaran, dan formulir pendaftaran online.`,
    alternates: { canonical: '/pendaftaran-santri-baru' },
  };
}

function DaftarSyarat({ judul, isi }: { judul: string; isi: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-blue-900">{judul}</h3>
      <ul className="mt-3 divide-y divide-blue-200 border-y border-blue-200">
        {isi.map((item) => (
          <li key={item} className="py-3 leading-relaxed text-gray-800">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function PendaftaranSantriBaru() {
  const pengaturan = await ambilPengaturan();

  return (
    <main className="min-h-screen">
      <Navbar />

      <HeaderHalaman judul="Pendaftaran Santri Baru" jejak={{ name: 'Pendaftaran Santri Baru', path: '/pendaftaran-santri-baru' }}>
        <p className="text-xl font-semibold text-yellow-400">Tahun Ajaran {tahunAjaranLengkap(pengaturan)}</p>
        <p className="mt-2">Pesantren Tadabbur Al-Qur&apos;an Amsa001 Gadog, untuk putra dan putri lulusan SD dan SMP.</p>
      </HeaderHalaman>

      <PSBBanner
        gambar={pengaturan.bannerPsb}
        alt={`Banner Penerimaan Santri Baru ${tahunAjaran(pengaturan)} PTQ Amsa001`}
        href="#formulir"
        ajakan="Isi Formulir Pendaftaran"
        utama
      />

      {/* Content Section */}
      <section className="py-9 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Formulir Pendaftaran Online */}
          <div id="formulir" className="mb-16 scroll-mt-20">
            <h2 className="mx-auto mb-6 max-w-3xl text-3xl font-bold text-blue-900">Formulir Pendaftaran Online</h2>
            {pengaturan.psbDibuka ? (
              <RegistrationForm />
            ) : (
              <div className="mx-auto max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center sm:p-8">
                <p className="text-lg font-semibold text-blue-900">Pendaftaran Sedang Ditutup</p>
                <p className="mt-2 whitespace-pre-line text-gray-700">{pengaturan.pesanTutup}</p>
                <a
                  href={linkWhatsApp(pengaturan.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
                >
                  Tanya Admin via WhatsApp
                </a>
              </div>
            )}
          </div>

          {/* Alur Pendaftaran — tanpa CTA button di bawah */}
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <AlurPendaftaran hideCTA={true} />
          </div>

          {/* Persyaratan Pendaftaran */}
          <div className="mb-16 -mx-4 bg-blue-50 px-4 py-12 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <h2 className="text-3xl font-bold text-blue-900">Persyaratan Pendaftaran</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              <DaftarSyarat
                judul="Dokumen yang diperlukan"
                isi={[
                  'Fotocopy Kartu Keluarga (KK)',
                  'Fotocopy Akta Kelahiran',
                  'Fotocopy Ijazah/SKHUN terakhir',
                  'Fotocopy KTP Orang Tua/Wali',
                  'Pas foto 3x4',
                  'Surat keterangan sehat dari dokter (opsional)',
                ]}
              />
              <DaftarSyarat
                judul="Syarat calon santri"
                isi={[
                  `Muslim/muslimah, berusia ${rentangUsia(pengaturan)} tahun`,
                  'Berijazah SD/MI atau SMP/MTs',
                  "Mampu membaca Al-Qur'an dengan baik dan benar",
                  'Latar belakang pribadi, keluarga, dan sosial yang baik',
                  "Memiliki motivasi dan semangat untuk menuntut ilmu, menghafal Al-Qur'an, dan belajar",
                ]}
              />
            </div>
          </div>

          {/* Butuh Bantuan */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl font-bold mb-6">Butuh Bantuan?</h2>
            <p className="text-xl mb-6">Hubungi kami untuk informasi lebih lanjut</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a
                href={linkWhatsApp(pengaturan.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
              >
                WhatsApp: {tampilWhatsApp(pengaturan.whatsapp)}
              </a>
              <a
                href={`mailto:${pengaturan.email}`}
                className="bg-white text-blue-900 px-5 md:px-6 py-3 rounded-full text-sm md:text-base font-semibold hover:bg-gray-100 transition"
              >
                <span className="hidden sm:inline">Email: </span>{pengaturan.email}
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
