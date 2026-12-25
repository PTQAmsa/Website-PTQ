import { isAdminAuthenticated } from '@/lib/admin-auth';
import AdminLoginForm from './AdminLoginForm';
import { PeringatanCms } from './_cms/PeringatanCms';

interface PageProps {
  searchParams: Promise<{ error?: string }>;
}

const PINTASAN = [
  ['/admin/pendaftaran', 'Pendaftar', 'Lihat pendaftar, ubah tahapan, catat pembayaran, unduh Excel'],
  ['/admin/tes-bakat', 'Tes Bakat', 'Lihat siapa saja yang mengisi tes dan hasilnya'],
  ['/admin/artikel', 'Artikel', 'Tulis, jadwalkan, dan ubah artikel'],
  ['/admin/konten/pengumuman', 'Pengumuman', 'Kabar singkat di beranda, tampil sesuai tanggal'],
  ['/admin/konten/galeri', 'Galeri', 'Tambah dan urutkan foto kegiatan'],
  ['/admin/konten/ekskul', 'Ekstrakurikuler', 'Nama dan foto kegiatan ekskul'],
  ['/admin/konten/faq', 'Tanya Jawab (FAQ)', 'Pertanyaan yang sering diajukan wali'],
  ['/admin/konten/guru', 'Dewan Guru', 'Foto atau avatar, nama, dan jabatan guru'],
  ['/admin/konten/pengaturan', 'PSB & Kontak', 'Buka/tutup pendaftaran, tahun ajaran, biaya, WhatsApp'],
];

export default async function AdminBeranda({ searchParams }: PageProps) {
  const { error } = await searchParams;
  if (!(await isAdminAuthenticated())) return <AdminLoginForm next="/admin" error={error} />;

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <PeringatanCms />
      <h1 className="mb-5 text-xl font-semibold text-gray-800">Mau mengubah apa?</h1>
      <ul className="grid gap-3 sm:grid-cols-2">
        {PINTASAN.map(([href, judul, isi]) => (
          <li key={href}>
            {/* <a> biasa seperti di MenuAdmin */}
            <a href={href} className="block h-full rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-emerald-500">
              <span className="block font-semibold text-gray-800">{judul}</span>
              <span className="mt-0.5 block text-sm text-gray-500">{isi}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
