import 'server-only';
import sanitizeHtml from 'sanitize-html';
import { isFotoSitus } from '@/lib/cms/media';
import { SITE_URL } from '@/lib/site';

/**
 * Bersihkan isi artikel dari editor (termasuk tempelan dari Word / Google Docs)
 * menjadi HTML sederhana yang sama dengan artikel lama: p, h3, daftar, kutipan,
 * tautan, dan foto. Script, gaya, dan atribut lain dibuang.
 */
export function bersihkanHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ['p', 'h3', 'h4', 'strong', 'em', 'ul', 'ol', 'li', 'blockquote', 'a', 'br', 'hr', 'img'],
    allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt', 'loading'] },
    allowedSchemes: ['https', 'http', 'mailto', 'tel'],
    allowProtocolRelative: false,
    transformTags: {
      h1: 'h3', // h1 hanya untuk judul artikel
      h2: 'h3',
      h5: 'h4',
      h6: 'h4',
      b: 'strong',
      i: 'em',
      a: (_tag, attribs): sanitizeHtml.Tag => {
        const asal = (attribs.href ?? '').trim();
        if (!asal) return { tagName: 'a', attribs: {} };
        const href = asal.replace(SITE_URL, '') || '/';
        const luar = /^https?:/i.test(href);
        return {
          tagName: 'a',
          attribs: luar ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href },
        };
      },
      img: (_tag, attribs) => ({
        tagName: 'img',
        attribs: { src: attribs.src ?? '', alt: attribs.alt ?? '', loading: 'lazy' },
      }),
    },
    exclusiveFilter: (frame) => frame.tag === 'img' && !isFotoSitus(frame.attribs.src),
  }).trim();
}

/** Ada isinya atau hanya tag kosong ("<p></p>")? */
export function isHtmlKosong(html: string): boolean {
  return !/<img\b/.test(html) && !html.replace(/<[^>]*>|&nbsp;/g, '').trim();
}
