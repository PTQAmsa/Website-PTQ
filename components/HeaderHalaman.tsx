import type { ReactNode } from 'react';
import Breadcrumb from './Breadcrumb';
import HeaderDecor from './HeaderDecor';

/** Header biru halaman dalam: jejak halaman, judul, dan kalimat pengantar, rata kiri. */
export default function HeaderHalaman({
  judul,
  jejak,
  children,
}: {
  judul: string;
  /** Kosong = tanpa jejak halaman (mis. halaman pribadi). */
  jejak?: { name: string; path: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-blue-900 pt-28 pb-14">
      <HeaderDecor />
      <div className="parallax-isi relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {jejak && <Breadcrumb items={[jejak]} align="start" />}
        <h1 className="max-w-3xl text-4xl md:text-5xl font-bold leading-tight text-balance text-white">{judul}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">{children}</div>}
      </div>
    </section>
  );
}
