import { notFound } from 'next/navigation';
import { authors } from '@/data/authors';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getArticleBySlug } from '@/lib/cms/artikel';
import AdminLoginForm from '../../../AdminLoginForm';
import { PeringatanCms } from '../../../_cms/PeringatanCms';
import EditorArtikel from '../../EditorArtikel';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ error?: string }>;
}

export default async function UbahArtikelPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { error } = await searchParams;
  if (!(await isAdminAuthenticated())) return <AdminLoginForm next={`/admin/artikel/${slug}/ubah`} error={error} />;

  const artikel = await getArticleBySlug(slug);
  if (!artikel) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
      <PeringatanCms />
      <h1 className="mb-4 text-xl font-semibold text-gray-800">Ubah artikel</h1>
      <EditorArtikel baru={false} versi={artikel.versi} penulis={Object.keys(authors)} awal={artikel} />
    </main>
  );
}
