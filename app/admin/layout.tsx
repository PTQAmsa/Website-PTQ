import type { Metadata } from 'next';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import MenuAdmin from './MenuAdmin';

export const metadata: Metadata = {
  title: 'Admin Dashboard — PTQ Amsa001',
  description: 'Dashboard admin website PTQ Amsa001',
  robots: {
    index: false,
    follow: false,
  },
};

/** Menu hanya tampil setelah login. Tiap halaman tetap memeriksa sesi sendiri. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdminAuthenticated())) return <>{children}</>;

  return (
    <div className="min-h-screen bg-gray-50">
      <MenuAdmin />
      <div className="lg:pl-56">{children}</div>
    </div>
  );
}
