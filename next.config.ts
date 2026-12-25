// next.config.ts
// Mode dev (hot reload) butuh eval; versi online tidak
const scriptEval = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ""

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `default-src 'self'; script-src 'self'${scriptEval} 'unsafe-inline' https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https://i.ytimg.com https://*.supabase.co; font-src 'self'; connect-src 'self' https://*.supabase.co https://vitals.vercel-insights.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com; frame-ancestors 'none';`
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  },
  {
    // Website tidak memakai kamera, mikrofon, atau lokasi pengunjung
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
  }
]

// Foto yang diunggah lewat CMS (bucket publik media-situs)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

module.exports = {
  poweredByHeader: false,
  images: {
    remotePatterns: supabaseUrl
      ? [new URL('/storage/v1/object/public/media-situs/**', supabaseUrl)]
      : [],
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}