import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { FotoGaleri } from '@/lib/cms/tipe';

/** Ulangi foto sampai cukup memenuhi lebar layar; perlu agar geserannya tidak terputus. */
function penuhi(foto: FotoGaleri[]): FotoGaleri[] {
  const MINIMAL = 8;
  if (foto.length === 0) return [];
  return Array.from({ length: Math.ceil(MINIMAL / foto.length) }, () => foto).flat();
}

function Baris({ foto, arah, nomorAwal }: { foto: FotoGaleri[]; arah: 'kiri' | 'kanan'; nomorAwal: number }) {
  const isi = penuhi(foto);

  return (
    <div className="relative">
      <div
        className={`flex gap-6 ${arah === 'kiri' ? 'animate-scroll-left-seamless' : 'animate-scroll-right-seamless'}`}
        style={{ '--jumlah-foto': isi.length } as CSSProperties}
      >
        {/* Digandakan sekali supaya geserannya menyambung */}
        {[...isi, ...isi].map((item, i) => (
          <div
            key={i}
            className="relative flex-shrink-0 w-80 h-52 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
          >
            <Image
              src={item.foto}
              alt={item.keterangan || `Galeri ${(i % foto.length) + nomorAwal}`}
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              sizes="320px"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Facilities({ galeri }: { galeri: FotoGaleri[] }) {
  if (galeri.length === 0) return null;
  // Foto dibagi dua baris: separuh pertama bergeser ke kiri, sisanya ke kanan
  const tengah = galeri.length > 3 ? Math.ceil(galeri.length / 2) : galeri.length;
  const baris2 = galeri.slice(tengah);

  return (
    <section id="facilities" className="py-8 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto mb-12">
        <h2 className="text-4xl font-bold text-center mb-4 text-blue-800">
          Galeri Kegiatan
        </h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
      </div>

      <div className="space-y-8">
        <Baris foto={galeri.slice(0, tengah)} arah="kiri" nomorAwal={1} />
        {baris2.length > 0 && <Baris foto={baris2} arah="kanan" nomorAwal={tengah + 1} />}
      </div>

      <p className="text-center text-gray-800 mt-13 italic">
        Berbagai kegiatan pembelajaran dan ekstrakurikuler yang mengembangkan potensi santri
      </p>
    </section>
  );
}
