'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * Isi muncul perlahan dari bawah saat mulai terlihat di layar. Gaya animasinya
 * ada di globals.css ([data-reveal]); tanpa JavaScript atau bila pengunjung
 * memilih "kurangi animasi", isi langsung tampil seperti biasa.
 *
 * `float`: setelah muncul, elemen bergerak naik-turun pelan (melayang).
 */
export default function Reveal({
  children,
  delay = 0,
  float = false,
  className,
}: {
  children: ReactNode;
  /** Jeda sebelum muncul, dalam milidetik (untuk efek berurutan) */
  delay?: number;
  float?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = '';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      data-float={float ? '' : undefined}
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
