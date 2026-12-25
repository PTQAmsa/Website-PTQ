import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import BackToTop from '../components/BackToTop';
import WhatsAppFloat from '../components/WhatsAppFloat';
import PemuatHalaman from '../components/PemuatHalaman';
import { PengaturanProvider } from '../components/PengaturanProvider';
import { ambilPengaturan } from '../lib/cms/baca';
import { tampilWhatsApp } from '../lib/cms/pengaturan';

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] });

// Deskripsi beranda di hasil Google (±155 karakter)
const DESKRIPSI =
  "Pesantren putra-putri di Gadog, Bogor, untuk lulusan SD dan SMP. Santri menghafal sekaligus memahami Al-Qur'an, dengan ijazah Mu'adalah yang diakui Kemenag.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ptqamsa.id"),
  title: "Pesantren Tahfidz & Tadabbur Putra-Putri di Bogor | PTQ Amsa001",
  description: DESKRIPSI,
  keywords: ["pesantren bogor", "tahfidz quran bogor", "ptq amsa001", "tadabbur alquran", "pondok pesantren bogor", "pesantren gadog", "pesantren megamendung"],
  authors: [{ name: "PTQ Amsa001" }],
  openGraph: {
    title: "PTQ Amsa001 - Pesantren Tadabbur Al-Qur'an",
    description: DESKRIPSI,
    // Tanpa url di sini: halaman lain tidak ikut mengaku sebagai beranda saat dibagikan
    siteName: "PTQ Amsa001",
    images: [
      {
        url: "https://www.ptqamsa.id/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Santri dan ustadz PTQ Amsa001 Gadog",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PTQ Amsa001 - Pesantren Tadabbur Al-Qur'an",
    description: DESKRIPSI,
    images: ["https://www.ptqamsa.id/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pengaturan = await ambilPengaturan();
  const telepon = tampilWhatsApp(pengaturan.whatsapp).replaceAll(' ', '-');

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Pesantren Tadabbur Al-Qur'an Amsa001",
              "alternateName": "PTQ Amsa001",
              "url": "https://www.ptqamsa.id",
              "logo": "https://www.ptqamsa.id/Logo-color.png",
              "image": "https://www.ptqamsa.id/hero-bg-1.jpg",
              "description": "Pesantren tahfidz dan tadabbur Al-Qur'an putra-putri di Gadog, Megamendung, Bogor, dengan kurikulum Mu'adalah setara SMP–SMA",
              "telephone": telepon,
              "email": pengaturan.email,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jl. Cikopo Selatan, Gg. Yulias, Kampung Sukabirus, Desa Gadog",
                "addressLocality": "Megamendung, Kabupaten Bogor",
                "addressRegion": "Jawa Barat",
                "postalCode": "16770",
                "addressCountry": "ID"
              },
              // Sama dengan titik peta Google Maps di bagian Kontak
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -6.6629298,
                "longitude": 106.8781296
              },
              "hasMap": pengaturan.maps,
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Admissions",
                "telephone": telepon,
                "email": pengaturan.email,
                "availableLanguage": ["Indonesian", "Arabic", "English"]
              },
              "sameAs": [
                `https://www.instagram.com/${pengaturan.instagram}`,
                pengaturan.youtube,
                pengaturan.facebook
              ],
              "foundingDate": "2021",
              "founder": {
                "@type": "Person",
                "name": "KH. Drs. Aminullah Tsamud"
              }
            }).replace(/</g, "\\u003c")
          }}
        />
        
        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "PTQ Amsa001",
              "url": "https://www.ptqamsa.id"
            })
          }}
        />
      </head>
      <body className={plusJakartaSans.className}>
        <PengaturanProvider nilai={pengaturan}>
          {children}
          <BackToTop />
          <WhatsAppFloat />
        </PengaturanProvider>
        <PemuatHalaman />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
