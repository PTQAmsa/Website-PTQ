const LEBAR = 120;

/**
 * Garis deretan lengkung seperti arkade gedung pesantren. Pasang sebagai anak
 * pertama elemen biru yang `relative overflow-hidden`.
 */
export default function HeaderDecor() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 260"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      className="pointer-events-none absolute hidden md:block bottom-0 right-0 h-full max-h-80 opacity-15"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i * LEBAR} 0)`}>
          <path d="M8 262V112a52 52 0 0 1 104 0v150" />
          <path d="M24 262V112a36 36 0 0 1 72 0v150" />
        </g>
      ))}
    </svg>
  );
}
