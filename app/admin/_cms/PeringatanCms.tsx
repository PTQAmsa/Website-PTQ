import { isCmsSiap } from '@/lib/cms/baca';

/** Tampil selama tabel CMS belum dibuat, supaya admin tidak mengetik sia-sia. */
export async function PeringatanCms() {
  if (await isCmsSiap()) return null;
  return (
    <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <strong>CMS belum bisa menyimpan.</strong> Jalankan isi file <code>supabase/2026-12_cms.sql</code> di Supabase →
      SQL Editor, lalu muat ulang halaman ini.
    </p>
  );
}
