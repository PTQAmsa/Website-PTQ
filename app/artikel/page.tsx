import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { formatArticleDate } from '@/lib/articles';
import { getPublishedArticles } from '@/lib/cms/artikel';
import { ambilPengaturan } from '@/lib/cms/baca';
import { SITE_URL } from '@/lib/site';
import HeaderHalaman from '@/components/HeaderHalaman';

// Artikel terjadwal muncul tanpa deploy ulang (lihat lib/articles.ts)
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Artikel & Berita | PTQ Amsa001',
  description:
    'Artikel seputar tahfidz dan tadabbur Al-Qur\'an, kehidupan santri, dan tips orang tua dari Pesantren Tadabbur Al-Qur\'an Amsa001 Bogor.',
  alternates: { canonical: `${SITE_URL}/artikel` },
};

export default async function Artikel() {
  const [articles, { instagram }] = await Promise.all([getPublishedArticles(), ambilPengaturan()]);
  const [terbaru, ...lainnya] = articles;

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <HeaderHalaman judul="Artikel & Berita" jejak={{ name: 'Artikel', path: '/artikel' }}>
        Kabar santri, tips untuk orang tua, dan tulisan seputar tahfidz dan tadabbur Al-Qur&apos;an
      </HeaderHalaman>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Artikel terbaru */}
          {terbaru && (
            <Link href={`/artikel/${terbaru.slug}`} className="group mb-12 block items-center gap-10 lg:grid lg:grid-cols-[1.4fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-blue-100">
                <Image
                  src={terbaru.image}
                  alt={terbaru.title}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 1024px) 100vw, 710px"
                />
              </div>
              <div className="mt-4 lg:mt-0">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-blue-700">{terbaru.category}</span>
                  <span aria-hidden="true"> · </span>
                  <time dateTime={terbaru.publishedAt}>{formatArticleDate(terbaru.publishedAt)}</time>
                </p>
                <h2 className="mt-2 text-2xl md:text-3xl font-bold leading-snug text-blue-900 group-hover:text-blue-600 transition">
                  {terbaru.title}
                </h2>
                <p className="mt-3 leading-relaxed text-gray-700 line-clamp-3">{terbaru.excerpt}</p>
              </div>
            </Link>
          )}

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {lainnya.map((article) => (
              <Link 
                key={article.id}
                href={`/artikel/${article.slug}`}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-yellow-400 text-blue-900 text-xs font-semibold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <time dateTime={article.publishedAt} className="text-gray-500 text-sm">{formatArticleDate(article.publishedAt)}</time>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="text-blue-600 font-semibold hover:text-blue-800 transition flex items-center gap-2">
                    Baca Selengkapnya
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Ikuti kabar terbaru */}
          <div className="mt-12 bg-yellow-50 rounded-lg p-8 md:p-12">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Dapatkan Kabar Terbaru</h2>
              <p className="text-gray-700 mb-6">
                Artikel baru terbit setiap pekan. Ikuti kegiatan santri sehari-hari di media sosial kami.
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <a
                  href={`https://www.instagram.com/${instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition"
                >
                  Instagram @{instagram}
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
