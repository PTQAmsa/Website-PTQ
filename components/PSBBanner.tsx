import Image from 'next/image';
import Reveal from './Reveal';

/** Banner PSB: melayang pelan, dan membesar dengan tulisan ajakan saat disorot kursor. */
export default function PSBBanner({
  gambar,
  alt,
  href,
  ajakan,
  utama = false,
}: {
  gambar: string;
  alt: string;
  href: string;
  ajakan: string;
  /** Banner langsung terlihat saat halaman dibuka: tampil tanpa menunggu JavaScript. */
  utama?: boolean;
}) {
  const isi = (
    <a
      href={href}
      className="block relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-[1.02] group"
    >
      <Image src={gambar} alt={alt} width={1200} height={600} priority={utama} className="w-full h-auto object-cover" />
      <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-all duration-300"></div>
      <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-bold shadow-lg">{ajakan} →</div>
      </div>
    </a>
  );

  return (
    <section className="pt-12 pb-6 px-4 bg-white">
      {utama ? (
        <div className="muncul-melayang max-w-7xl mx-auto">{isi}</div>
      ) : (
        <Reveal float className="max-w-7xl mx-auto">
          {isi}
        </Reveal>
      )}
    </section>
  );
}
