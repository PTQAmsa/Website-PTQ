import { notFound } from 'next/navigation';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { todayInWib } from '@/lib/articles';
import { ambilKontenAdmin } from '@/lib/cms/baca';
import { JUDUL_KONTEN, isKunciKonten, type KontenCms, type KunciKonten } from '@/lib/cms/tipe';
import AdminLoginForm from '../../AdminLoginForm';
import EditorKonten from '../../_cms/EditorKonten';
import { PeringatanCms } from '../../_cms/PeringatanCms';

interface PageProps {
  params: Promise<{ kunci: string }>;
  searchParams: Promise<{ error?: string }>;
}

/** FAQ bawaan dari kode belum punya id; editor membutuhkannya untuk mengurutkan. */
function lengkapiIdFaq(faq: KontenCms['faq']): KontenCms['faq'] {
  return faq.map((k) => ({
    ...k,
    id: k.id ?? crypto.randomUUID(),
    questions: k.questions.map((t) => ({ ...t, id: t.id ?? crypto.randomUUID() })),
  }));
}

export default async function AdminKontenPage({ params, searchParams }: PageProps) {
  const { kunci } = await params;
  const { error } = await searchParams;
  if (!isKunciKonten(kunci)) notFound();
  if (!(await isAdminAuthenticated())) return <AdminLoginForm next={`/admin/konten/${kunci}`} error={error} />;

  const { nilai, versi } = await ambilKontenAdmin(kunci as KunciKonten);
  const isi = kunci === 'faq' ? lengkapiIdFaq(nilai as KontenCms['faq']) : nilai;

  return (
    <main className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
      <PeringatanCms />
      <h1 className="mb-4 text-xl font-semibold text-gray-800">{JUDUL_KONTEN[kunci]}</h1>
      <EditorKonten kunci={kunci} nilai={isi} versi={versi} hariIni={todayInWib()} />
    </main>
  );
}
