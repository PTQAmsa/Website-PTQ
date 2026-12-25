'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { JUDUL_KONTEN, type KunciKonten } from '@/lib/cms/tipe';

const konten = (kunci: KunciKonten) => ({ label: JUDUL_KONTEN[kunci], href: `/admin/konten/${kunci}` });

const MENU_ADMIN: { judul: string; isi: { label: string; href: string }[] }[] = [
  {
    judul: 'Pendaftaran',
    isi: [
      { label: 'Pendaftar', href: '/admin/pendaftaran' },
      { label: 'Tes Bakat', href: '/admin/tes-bakat' },
    ],
  },
  {
    judul: 'Isi website',
    isi: [
      { label: 'Artikel', href: '/admin/artikel' },
      konten('pengumuman'),
      konten('galeri'),
      konten('ekskul'),
      konten('faq'),
      konten('guru'),
    ],
  },
  { judul: 'Pengaturan', isi: [konten('pengaturan')] },
];

function DaftarMenu({ pathname }: { pathname: string }) {
  return (
    <>
      {MENU_ADMIN.map((grup) => (
        <div key={grup.judul} className="mb-4">
          <p className="px-3 pb-1 text-xs font-medium text-gray-400">{grup.judul}</p>
          {grup.isi.map((m) => {
            const aktif = pathname === m.href || pathname.startsWith(`${m.href}/`);
            return (
              // <a> biasa, bukan <Link>: browser bisa memperingatkan bila ada perubahan yang belum disimpan
              <a
                key={m.href}
                href={m.href}
                aria-current={aktif ? 'page' : undefined}
                className={`flex min-h-10 items-center rounded-lg px-3 text-sm ${
                  aktif ? 'bg-emerald-50 font-semibold text-emerald-700' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {m.label}
              </a>
            );
          })}
        </div>
      ))}
      <form method="POST" action="/api/admin/logout" className="border-t border-gray-100 pt-3">
        <button type="submit" className="flex min-h-10 w-full items-center rounded-lg px-3 text-sm text-gray-500 hover:bg-red-50 hover:text-red-600">
          Keluar
        </button>
      </form>
    </>
  );
}

/** Menu admin: kolom kiri di laptop, tombol "Menu" di HP. */
export default function MenuAdmin() {
  const pathname = usePathname();
  const [terbuka, setTerbuka] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <a href="/admin" className="font-semibold text-gray-800">
            Admin PTQ Amsa001
          </a>
          <button
            type="button"
            onClick={() => setTerbuka(!terbuka)}
            aria-expanded={terbuka}
            aria-controls="menu-admin-hp"
            className="min-h-10 rounded-lg border border-gray-300 px-4 text-sm font-medium text-gray-700"
          >
            {terbuka ? 'Tutup' : 'Menu'}
          </button>
        </div>
        {terbuka && (
          <nav id="menu-admin-hp" aria-label="Menu admin" className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-gray-100 p-3">
            <DaftarMenu pathname={pathname} />
          </nav>
        )}
      </header>

      <nav aria-label="Menu admin" className="fixed inset-y-0 left-0 hidden w-56 overflow-y-auto border-r border-gray-200 bg-white p-3 lg:block">
        <a href="/admin" className="mb-5 block px-3 pt-2 font-semibold text-gray-800">
          Admin PTQ Amsa001
        </a>
        <DaftarMenu pathname={pathname} />
      </nav>
    </>
  );
}
