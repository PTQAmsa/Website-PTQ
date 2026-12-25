import { isAdminAuthenticated } from '@/lib/admin-auth';
import { PESAN_TABEL_BELUM_ADA, isTabelBelumAda } from '@/lib/cms/baca';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import AdminLoginForm from '../AdminLoginForm';
import DaftarPeserta, { type PesertaTes } from './DaftarPeserta';

interface PageProps {
  searchParams: Promise<{ error?: string }>;
}

/** Batas baris sekali baca dari Supabase. */
const MAKSIMAL = 1000;

export default async function AdminTesBakatPage({ searchParams }: PageProps) {
  const { error: loginError } = await searchParams;
  if (!(await isAdminAuthenticated())) return <AdminLoginForm next="/admin/tes-bakat" error={loginError} />;

  const { data, count, error } = await getSupabaseAdmin()
    .from('hasil_tes_bakat')
    .select('id, nama, whatsapp, top1, top2, top3, skor, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .limit(MAKSIMAL);

  if (error) console.error('[admin] Gagal memuat hasil Tes Bakat:', error);
  const total = count ?? 0;

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <h1 className="text-xl font-semibold text-gray-800">Tes Bakat</h1>
      {error ? (
        <p role="alert" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {isTabelBelumAda(error) ? PESAN_TABEL_BELUM_ADA : 'Gagal memuat hasil tes. Coba muat ulang halaman beberapa saat lagi.'}
        </p>
      ) : (
        <>
          <p className="mb-5 mt-0.5 text-sm text-gray-500">
            {total} kali tes diisi{total > MAKSIMAL && `, ${MAKSIMAL} terbaru ditampilkan`}. Peserta sebelum menu ini ada
            tercatat di Google Sheets.
          </p>
          <DaftarPeserta peserta={(data ?? []) as PesertaTes[]} />
        </>
      )}
    </main>
  );
}
