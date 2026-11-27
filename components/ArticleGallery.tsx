'use client';

import { useEffect, useRef, useState } from 'react';

const INTERVAL_MS = 4500;

/**
 * Foto utama artikel yang bisa digeser (swipe) dan berganti otomatis.
 * Berhenti otomatis saat disentuh/di-hover dan bila pengguna memilih reduced motion.
 */
export default function ArticleGallery({ images, alt }: { images: string[]; alt: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  function goTo(i: number) {
    const track = trackRef.current;
    if (!track) return;
    const next = (i + images.length) % images.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
  }

  // Sinkronkan titik penanda dengan posisi geser (termasuk swipe manual)
  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  }

  useEffect(() => {
    if (paused || images.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => goTo(index + 1), INTERVAL_MS);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, images.length]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-roledescription="carousel"
        aria-label={`Foto artikel: ${alt}`}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${alt} (foto ${i + 1} dari ${images.length})`}
            className="w-full h-auto shrink-0 snap-center aspect-video object-cover"
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => goTo(index - 1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full"
        aria-label="Foto sebelumnya"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full"
        aria-label="Foto berikutnya"
      >
        ›
      </button>

      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => goTo(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-2.5 bg-white/60'}`}
            aria-label={`Tampilkan foto ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  );
}
