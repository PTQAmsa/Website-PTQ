import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PSBBanner from '@/components/PSBBanner';
import AlurPendaftaran from '@/components/AlurPendaftaran';
import About from '@/components/About';
import Programs from '@/components/Programs';
// import Testimonials from '@/components/Testimonials';
import Facilities from '@/components/Facilities';
import VideoSection from '@/components/VideoSection';
import FAQPreview from '@/components/FAQPreview';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Pengumuman from '@/components/Pengumuman';
import { ambilKonten } from '@/lib/cms/baca';
import { idVideoYoutube } from '@/lib/cms/pengaturan';
import type { Metadata } from 'next';

// Pengumuman tampil & berakhir sesuai tanggalnya tanpa deploy ulang
export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function Home() {
  const [pengaturan, pengumuman, galeri, ekskul, faq] = await Promise.all([
    ambilKonten('pengaturan'),
    ambilKonten('pengumuman'),
    ambilKonten('galeri'),
    ambilKonten('ekskul'),
    ambilKonten('faq'),
  ]);
  const videoId = idVideoYoutube(pengaturan.videoProfil);

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Pengumuman daftar={pengumuman} pengaturan={pengaturan} />
      <PSBBanner
        gambar={pengaturan.bannerBeranda}
        alt="Penerimaan Santri Baru PTQ Amsa001"
        href="/pendaftaran-santri-baru"
        ajakan="Lihat Info Pendaftaran"
      />
      <AlurPendaftaran />
      <About />
      <Programs ekskul={ekskul} />
      {/* <Testimonials /> */}
      <Facilities galeri={galeri} />
      {videoId && <VideoSection videoId={videoId} />}
      <FAQPreview faq={faq} pengaturan={pengaturan} />
      <Contact pengaturan={pengaturan} />
      <Footer />
    </main>
  );
}
