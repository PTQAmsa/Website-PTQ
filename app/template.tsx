'use client';

import { useEffect, useState, type ReactNode } from 'react';

// Tampilan pertama tidak diberi efek supaya halaman langsung terlihat (penting
// untuk skor kecepatan Google); efek memudar hanya saat pindah halaman.
let halamanPertamaTampil = false;

export default function Template({ children }: { children: ReactNode }) {
  const [animasi] = useState(() => halamanPertamaTampil);

  useEffect(() => {
    halamanPertamaTampil = true;
  }, []);

  return <div className={animasi ? 'halaman-masuk' : undefined}>{children}</div>;
}
