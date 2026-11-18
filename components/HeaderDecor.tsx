/**
 * Hiasan latar header biru (cahaya lembut + motif) yang bergerak lebih lambat
 * dari isi saat halaman digulir (efek parallax, lihat .parallax-bg di
 * globals.css). Pasang sebagai anak pertama <section> yang `relative overflow-hidden`.
 */
export default function HeaderDecor() {
  return (
    <div aria-hidden="true" className="parallax-bg pointer-events-none absolute inset-0">
      <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-yellow-400/15 blur-3xl" />
      <div className="absolute -bottom-28 right-[-4rem] h-96 w-96 rounded-full bg-blue-400/25 blur-3xl" />
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2LTIuNjkgNi02cy0yLjY5LTYtNi02LTYgMi42OS02IDYgMi42OSA2IDYgNnptMC00YzEuMSAwIDItLjkgMi0ycy0uOS0yLTItMi0yIC45LTIgMiAuOSAyIDIgMnoiLz48L2c+PC9nPjwvc3ZnPg==')]" />
    </div>
  );
}
