import { todayInWib } from '@/lib/articles';
import type { Pengaturan } from '@/lib/cms/pengaturan';
import { TeksCms } from '@/lib/cms/teks';
import type { Pengumuman as IsiPengumuman } from '@/lib/cms/tipe';

/** Pengumuman di beranda. Tidak tampil sama sekali bila tidak ada yang sedang berlaku. */
export default function Pengumuman({ daftar, pengaturan }: { daftar: IsiPengumuman[]; pengaturan: Pengaturan }) {
  const hariIni = todayInWib();
  const berlaku = daftar.filter((p) => p.mulai <= hariIni && (!p.selesai || p.selesai >= hariIni));
  if (berlaku.length === 0) return null;

  return (
    <section aria-labelledby="judul-pengumuman" className="bg-white px-4 pt-12">
      <div className="mx-auto max-w-7xl">
        <h2 id="judul-pengumuman" className="mb-5 text-2xl font-bold text-blue-900">
          Pengumuman
        </h2>
        <ul className={`grid gap-4 ${berlaku.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {berlaku.map((p) => (
            <li key={p.id} className="rounded-2xl border border-yellow-300 bg-yellow-50 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-blue-900">{p.judul}</h3>
              {p.isi && (
                <div className="mt-2 leading-relaxed text-gray-700">
                  <TeksCms teks={p.isi} pengaturan={pengaturan} />
                </div>
              )}
              {p.tautan && (
                <a
                  href={p.tautan}
                  {...(p.tautan.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="mt-4 inline-block rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  {p.labelTautan || 'Selengkapnya'}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
