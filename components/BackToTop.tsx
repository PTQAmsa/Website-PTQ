'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Dipasang sekali di app/layout.tsx, jadi ada di semua halaman publik. */
export default function BackToTop() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [diklik, setDiklik] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);
    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Sentuhan di HP terlalu singkat untuk :active, jadi warna kuning ditahan sebentar
  useEffect(() => {
    if (!diklik) return;
    const jeda = setTimeout(() => setDiklik(false), 700);
    return () => clearTimeout(jeda);
  }, [diklik]);

  // Di halaman admin tombol ini menutupi tombol Simpan
  if (!isVisible || pathname.startsWith('/admin')) return null;

  return (
    <button
      onClick={() => {
        setDiklik(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      className={`fixed bottom-24 right-3 sm:right-10 z-[60] p-3 sm:p-4 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 cursor-pointer ${
        diklik
          ? 'bg-yellow-400 text-blue-900'
          : 'bg-blue-600 text-white hover:bg-white hover:text-blue-600 active:bg-yellow-400 active:text-blue-900'
      }`}
      aria-label="Kembali ke atas"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}
