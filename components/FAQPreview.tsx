import FAQAccordion from './FAQAccordion';
import type { FaqCategory } from '@/data/faqData';
import type { Pengaturan } from '@/lib/cms/pengaturan';
import { TeksCms } from '@/lib/cms/teks';

/** Pertanyaan yang ditandai "tampilkan di beranda" di CMS. */
export default function FAQPreview({ faq, pengaturan }: { faq: FaqCategory[]; pengaturan: Pengaturan }) {
  const pilihan = faq.flatMap((k) => k.questions).filter((item) => item.beranda);
  if (pilihan.length === 0) return null;

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-4xl font-bold leading-tight text-blue-800 mb-4">Yang sering ditanyakan orang tua</h2>
          <div className="w-24 h-1 bg-yellow-400 mb-6"></div>
          <a
            href="/faq"
            className="inline-block border-2 border-blue-700 text-blue-700 px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 hover:text-white transition"
          >
            Lihat Semua Pertanyaan
          </a>
        </div>
        <div className="border-t border-gray-300">
          {pilihan.map((item) => (
            <FAQAccordion
              key={item.q}
              model="garis"
              question={item.q}
              answer={<TeksCms teks={item.aBeranda || item.a} pengaturan={pengaturan} />}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
