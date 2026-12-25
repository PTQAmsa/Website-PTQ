import { authors } from '@/data/authors';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { todayInWib } from '@/lib/articles';
import AdminLoginForm from '../../AdminLoginForm';
import { PeringatanCms } from '../../_cms/PeringatanCms';
import EditorArtikel from '../EditorArtikel';

interface PageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function TulisArtikelPage({ searchParams }: PageProps) {
  const { error } = await searchParams;
  if (!(await isAdminAuthenticated())) return <AdminLoginForm next="/admin/artikel/tulis" error={error} />;

  return (
    <main className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
      <PeringatanCms />
      <h1 className="mb-4 text-xl font-semibold text-gray-800">Tulis artikel</h1>
      <EditorArtikel
        baru
        versi={0}
        penulis={Object.keys(authors)}
        awal={{
          title: '',
          slug: '',
          excerpt: '',
          content: '',
          image: '',
          author: '',
          publishedAt: todayInWib(),
          category: '',
          tags: [],
          status: 'draf',
        }}
      />
    </main>
  );
}
