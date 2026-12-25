import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FAQSearch from '../../components/FAQSearch';
import IkonKontak from '@/components/IkonKontak';
import HeaderHalaman from '@/components/HeaderHalaman';
import { ambilKonten } from '@/lib/cms/baca';
import { teksPolos } from '@/lib/cms/teks';
import { linkWhatsApp } from '@/lib/psb/pilihan';

export const metadata: Metadata = {
  title: 'Tanya Jawab Seputar Pesantren (FAQ) | PTQ Amsa001',
  description: 'Temukan jawaban atas pertanyaan umum seputar PTQ Amsa001 — kurikulum, fasilitas, pendaftaran, biaya, dan lainnya.',
  alternates: { canonical: '/faq' },
};

export default async function FAQPage() {
  const [faq, pengaturan] = await Promise.all([ambilKonten('faq'), ambilKonten('pengaturan')]);

  // Daftar tanya-jawab untuk Google dan mesin AI (isi sama dengan halaman)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.flatMap((cat) =>
      cat.questions.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: teksPolos(item.a, pengaturan) },
      })),
    ),
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <main className="min-h-screen bg-gray-50">
        <HeaderHalaman judul="FAQ - Pertanyaan yang Sering Diajukan" jejak={{ name: 'FAQ', path: '/faq' }}>
          <p className="text-2xl italic text-blue-200">Frequently Asked Question</p>
          <p className="mt-3">Temukan jawaban atas pertanyaan umum seputar PTQ Amsa001</p>
          <div className="w-24 h-1 bg-yellow-400 mt-6" />
        </HeaderHalaman>

        {/* Search bar + FAQ list */}
        <section className="bg-gray-50">
          <FAQSearch faq={faq} />
        </section>

        {/* CTA Section */}
        <section className="bg-blue-900 py-8 text-white">
          <div className="max-w-7xl mx-auto flex flex-col gap-5 px-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Ada yang belum terjawab?</h2>
              <p className="mt-1 text-blue-100">Admin menjawab lewat WhatsApp.</p>
            </div>
            <a
              href={linkWhatsApp(pengaturan.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start bg-yellow-400 text-blue-900 px-6 py-3 rounded-full font-bold hover:bg-yellow-300 transition md:self-auto"
            >
              <IkonKontak nama="whatsapp" className="h-5 w-5" />
              Hubungi via WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
