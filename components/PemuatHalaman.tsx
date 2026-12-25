'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Layar tunggu (logo + garis berputar) saat pengunjung pindah halaman dan
 * halaman tujuan belum siap. Sengaja tidak memakai app/loading.tsx: file itu
 * membuat setiap halaman dikirim dua tahap (layar tunggu dulu, isi menyusul),
 * yang memperlambat tampilan pertama dan menurunkan skor Google.
 *
 * Layar baru terlihat bila perpindahan lebih lama dari ±0,3 detik (lihat
 * .pemuat di globals.css), jadi tidak berkedip pada perpindahan cepat.
 */
export default function PemuatHalaman() {
  const pathname = usePathname();
  const [tujuan, setTujuan] = useState<string | null>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest('a');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const url = new URL(link.href, location.href);
      // Di admin, pindah halaman bisa dibatalkan (perubahan belum disimpan); layar ini akan tertahan
      if (location.pathname.startsWith('/admin')) return;
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setTujuan(url.pathname);
    }
    // Kembali lewat tombol Back (halaman diambil dari cache browser): tutup layar
    const onPageShow = () => setTujuan(null);
    // Fase capture: <Link> Next.js membatalkan klik bawaan, jadi kita perlu melihatnya lebih dulu
    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);

  // Jaga-jaga bila perpindahan batal: layar tidak boleh tertahan
  useEffect(() => {
    if (!tujuan) return;
    const t = setTimeout(() => setTujuan(null), 15000);
    return () => clearTimeout(t);
  }, [tujuan]);

  // Sudah sampai: kosongkan, supaya tombol kembali di browser tidak memunculkan layar ini
  if (tujuan && tujuan === pathname) setTujuan(null);
  if (!tujuan || tujuan === pathname) return null;

  return (
    <div
      role="status"
      aria-label="Memuat halaman"
      className="pemuat fixed inset-0 z-[100] flex items-center justify-center bg-[#23438a]"
    >
      <div className="relative h-32 w-32">
        <span className="pemuat-cincin absolute inset-0 rounded-full border-2 border-transparent border-t-white/90 border-b-white/40" />
        <span className="pemuat-cincin-dalam absolute inset-3 rounded-full border border-transparent border-l-yellow-300/80 border-r-white/30" />
        {/* eslint-disable-next-line @next/next/no-img-element -- ikon kecil, tidak perlu dioptimasi */}
        <img src="/logo-lambang.png" alt="" width={64} height={64} className="pemuat-logo absolute inset-0 m-auto h-16 w-16" />
      </div>
    </div>
  );
}
