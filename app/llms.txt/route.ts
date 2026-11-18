import faqData, { jawabanTeks } from '@/data/faqData';
import { getPublishedArticles } from '@/lib/articles';
import { SITE_URL } from '@/lib/site';

/**
 * /llms.txt: ringkasan pesantren dalam teks biasa untuk mesin AI (ChatGPT,
 * Gemini, Perplexity, dll.), mengikuti format usulan llmstxt.org. Daftar
 * artikel ikut bertambah otomatis saat artikel terjadwal terbit.
 */

// Dibuat per permintaan (seperti sitemap) supaya artikel terjadwal langsung masuk
export const dynamic = 'force-dynamic';

const HALAMAN = [
  ['Pendaftaran Santri Baru 2027/2028', '/pendaftaran-santri-baru', 'syarat, dokumen, alur, dan formulir pendaftaran online'],
  ['Tentang Pesantren', '/tentang-pesantren', 'profil, pendiri, program pendidikan, kehidupan asrama, fasilitas'],
  ['Tanya Jawab (FAQ)', '/faq', 'kurikulum, ijazah, fasilitas, peraturan, biaya, pendaftaran, lokasi'],
  ['Beasiswa Yatim & Dhuafa', '/beasiswa', 'potongan SPP 50% dan bebas wakaf pembangunan'],
  ['Majelis Kyai', '/majelis-kyai', 'para kyai pengasuh dan pembimbing'],
  ['Visi & Misi', '/visi-misi', 'visi, misi, dan nilai-nilai pesantren'],
  ['Tes Bakat Multiple Intelligence', '/tes-bakat', 'tes minat dan bakat gratis untuk calon santri'],
  ['Artikel', '/artikel', 'tulisan guru PTQ Amsa001 untuk orang tua dan santri'],
];

export function GET() {
  const artikel = getPublishedArticles();

  const teks = `# Pesantren Tadabbur Al-Qur'an Amsa001 (PTQ Amsa001)

> Pesantren tahfidz dan tadabbur Al-Qur'an untuk putra dan putri di Desa Gadog, Kecamatan Megamendung, Kabupaten Bogor, Jawa Barat. Berdiri tahun 2021, saat ini membina sekitar 80 santri. Jenjang setingkat SMP/MTs sampai SMA/MA dengan ijazah Mu'adalah Mu'allimien yang diakui Kementerian Agama.

## Fakta utama

- Nama lengkap: Pesantren Tadabbur Al-Qur'an Amsa001 Gadog (disingkat PTQ Amsa001 atau PTQ Amsa)
- Alamat: Jl. Cikopo Selatan (Pasirmuncang), Gg. Yulias, Kampung Sukabirus, Desa Gadog, Kec. Megamendung, Kab. Bogor, Jawa Barat 16770
- Berdiri: 2021, didirikan oleh KH. Drs. Aminullah Tsamud yang juga menjadi pengasuh pesantren
- Santri: sekitar 80 santri putra dan putri, asrama terpisah
- Jenjang: setingkat SMP/MTs dan SMA/MA, untuk lulusan SD/MI dan SMP/MTs
- Kurikulum: Mu'adalah Mu'allimien (kurikulum Gontor) dipadukan dengan Kurikulum Merdeka, pembelajaran berbasis proyek, bahasa Arab dan Inggris, serta pelajaran umum
- Al-Qur'an: target hafalan 1 juz per tahun dengan penekanan pada kualitas bacaan dan pemahaman makna (tadabbur); setoran harian dan murajaah terjadwal
- Aturan: santri tidak membawa HP/gadget; pengawasan 24 jam oleh asatidz yang tinggal di pesantren; penjengukan minimal 2 minggu sekali
- Biaya masuk: pendaftaran Rp200.000, perlengkapan asrama Rp1.000.000, wakaf pembangunan Rp5.000.000 (bisa dicicil 2x)
- Iuran bulanan: Rp1.350.000 (SPP Rp600.000, makan Rp550.000, laundry Rp200.000)
- Beasiswa: santri yatim/dhuafa mendapat potongan SPP 50% dan bebas wakaf pembangunan
- Pendaftaran: Gelombang 1 Desember–Februari, Gelombang 2 Maret–April, Gelombang 3 Mei–Juni; online di ${SITE_URL}/pendaftaran-santri-baru atau datang langsung
- Kontak: WhatsApp +62 856-9225-3516, email pesantrentaddaburquran@gmail.com
- Media sosial: Instagram @ptqamsa001, YouTube @pesantrentadabburalquranamsa

## Halaman utama

${HALAMAN.map(([nama, path, isi]) => `- [${nama}](${SITE_URL}${path}): ${isi}`).join('\n')}

## Tanya jawab

${faqData
  .flatMap((cat) => cat.questions)
  .map((item) => `- ${item.q} ${jawabanTeks(item)}`)
  .join('\n')}

## Artikel

${artikel.map((a) => `- [${a.title}](${SITE_URL}/artikel/${a.slug}): ${a.excerpt}`).join('\n')}
`;

  return new Response(teks, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
