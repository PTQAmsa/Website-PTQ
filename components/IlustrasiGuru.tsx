const KULIT = '#d9a27a';
const KULIT_TUA = '#c48a63';
const BAYANGAN = '#00000022';

/** Ilustrasi pengganti foto guru: ustadz berpeci atau ustadzah berjilbab, tanpa wajah. */
export default function IlustrasiGuru({
  jenis,
  warna,
  className,
}: {
  jenis: 'ustadz' | 'ustadzah';
  /** Warna baju atau jilbab. */
  warna: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 240" aria-hidden="true" className={className}>
      {jenis === 'ustadzah' ? (
        <>
          <path d="M14 240C16 190 50 172 100 172s84 18 86 68z" fill={warna} />
          <path d="M100 24C52 24 46 72 49 108c2 34-16 58-20 92 40 26 102 26 142 0-4-34-22-58-20-92 3-36-3-84-51-84z" fill={warna} />
          <path d="M58 150c20 34 64 34 84 0 10 26 12 40 8 60-30 12-70 12-100 0-4-20-2-34 8-60z" fill={BAYANGAN} />
          <ellipse cx="100" cy="98" rx="33" ry="41" fill={KULIT} />
          <path d="M66 92c2-32 16-44 34-44s32 12 34 44c-8-18-20-24-34-24s-26 6-34 24z" fill="#ffffff55" />
        </>
      ) : (
        <>
          <path d="M12 240c2-52 38-70 88-70s86 18 88 70z" fill={warna} />
          <path d="M83 128h34v44c-8 12-26 12-34 0z" fill={KULIT_TUA} />
          <path d="M80 166l20 18 20-18 6 8-26 26-26-26z" fill={BAYANGAN} />
          <path d="M98 186h4v54h-4z" fill={BAYANGAN} />
          <ellipse cx="62" cy="104" rx="7" ry="11" fill={KULIT_TUA} />
          <ellipse cx="138" cy="104" rx="7" ry="11" fill={KULIT_TUA} />
          <ellipse cx="100" cy="100" rx="38" ry="46" fill={KULIT} />
          <path d="M61 86l5-44c18-12 50-12 68 0l5 44c-22-12-56-12-78 0z" fill="#1f2937" />
        </>
      )}
    </svg>
  );
}
