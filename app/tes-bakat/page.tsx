import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import MITest from '../../components/MITest';
import HeaderHalaman from '@/components/HeaderHalaman';

export const metadata: Metadata = {
  title: 'Tes Bakat Multiple Intelligence Gratis | PTQ Amsa001',
  description: 'Temukan kecerdasan dominan anakmu melalui Tes Multiple Intelligence PTQ Amsa001. Gratis dan hanya butuh 2 menit!',
  alternates: { canonical: '/tes-bakat' },
};

export default function TesBakatPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50">
        <HeaderHalaman judul="Mau tahu potensi bakat putra-putri Bapak/Ibu?" jejak={{ name: 'Tes Bakat', path: '/tes-bakat' }}>
          Tes singkat Multiple Intelligence. Gratis, sekitar 2 menit.
        </HeaderHalaman>
        <MITest />
      </main>
      <Footer />
    </>
  );
}
