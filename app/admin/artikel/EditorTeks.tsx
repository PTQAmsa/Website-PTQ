'use client';

import Image from '@tiptap/extension-image';
import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TombolUnggah } from '../_cms/ui';

/**
 * Editor isi artikel. Hanya menyediakan format yang memang dipakai di website;
 * tempelan dari Word / Google Docs otomatis disederhanakan, lalu dibersihkan
 * lagi di server (lib/cms/html.ts).
 */
const EKSTENSI = [
  StarterKit.configure({
    heading: { levels: [3] },
    code: false,
    codeBlock: false,
    strike: false,
    underline: false,
    link: { openOnClick: false, HTMLAttributes: { target: null, rel: null } },
  }),
  Image,
];

function TombolFormat({ label, nama, aktif, onKlik }: { label: React.ReactNode; nama: string; aktif?: boolean; onKlik: () => void }) {
  return (
    <button
      type="button"
      title={nama}
      aria-label={nama}
      aria-pressed={aktif}
      // Tanpa ini, kursor & teks yang diblok di editor hilang saat tombol ditekan
      onMouseDown={(e) => e.preventDefault()}
      onClick={onKlik}
      className={`min-h-10 min-w-10 shrink-0 rounded-lg px-3 text-sm ${aktif ? 'bg-emerald-100 text-emerald-800' : 'text-gray-700 hover:bg-gray-100'}`}
    >
      {label}
    </button>
  );
}

function aturTautan(editor: Editor) {
  const lama = (editor.getAttributes('link').href as string | undefined) ?? '';
  const isi = window.prompt('Alamat tautan (https://... atau /faq). Kosongkan untuk menghapus tautan.', lama);
  if (isi === null) return;
  const href = isi.trim();
  const rantai = editor.chain().focus().extendMarkRange('link');
  if (!href) rantai.unsetLink().run();
  else rantai.setLink({ href: /^(https?:\/\/|mailto:|\/)/.test(href) ? href : `https://${href}` }).run();
}

function BilahFormat({ editor }: { editor: Editor }) {
  const a = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      tebal: e.isActive('bold'),
      miring: e.isActive('italic'),
      subjudul: e.isActive('heading'),
      poin: e.isActive('bulletList'),
      nomor: e.isActive('orderedList'),
      kutipan: e.isActive('blockquote'),
      tautan: e.isActive('link'),
    }),
  });
  const r = () => editor.chain().focus();

  return (
    <div role="toolbar" aria-label="Format tulisan" className="sticky top-14 z-10 flex gap-1 overflow-x-auto rounded-t-lg border-b border-gray-200 bg-white p-1.5 lg:top-0">
      <TombolFormat label={<strong>B</strong>} nama="Tebal" aktif={a.tebal} onKlik={() => r().toggleBold().run()} />
      <TombolFormat label={<em>I</em>} nama="Miring" aktif={a.miring} onKlik={() => r().toggleItalic().run()} />
      <TombolFormat label="Subjudul" nama="Subjudul" aktif={a.subjudul} onKlik={() => r().toggleHeading({ level: 3 }).run()} />
      <TombolFormat label="• Poin" nama="Daftar poin" aktif={a.poin} onKlik={() => r().toggleBulletList().run()} />
      <TombolFormat label="1. Nomor" nama="Daftar bernomor" aktif={a.nomor} onKlik={() => r().toggleOrderedList().run()} />
      <TombolFormat label="Kutipan" nama="Kutipan" aktif={a.kutipan} onKlik={() => r().toggleBlockquote().run()} />
      <TombolFormat label="Tautan" nama="Tautan" aktif={a.tautan} onKlik={() => aturTautan(editor)} />
      <TombolFormat label="↶" nama="Urungkan" onKlik={() => r().undo().run()} />
      <TombolFormat label="↷" nama="Ulangi" onKlik={() => r().redo().run()} />
    </div>
  );
}

export default function EditorTeks({ awal, onUbah }: { awal: string; onUbah: (html: string) => void }) {
  const editor = useEditor({
    extensions: EKSTENSI,
    content: awal,
    immediatelyRender: false, // halaman dirender dulu di server
    editorProps: {
      attributes: {
        class: 'prose max-w-none min-h-72 px-4 py-4 text-gray-700 focus:outline-none',
        'aria-label': 'Isi artikel',
      },
    },
    onUpdate: ({ editor: e }) => onUbah(e.getHTML()),
  });

  if (!editor) return <div className="min-h-80 rounded-lg border border-gray-300 bg-white" />;

  return (
    <div>
      <div className="rounded-lg border border-gray-300 bg-white focus-within:border-emerald-500">
        <BilahFormat editor={editor} />
        <EditorContent editor={editor} />
      </div>
      <div className="mt-2">
        <TombolUnggah
          label="+ Sisipkan foto di tulisan"
          onSelesai={({ url }) => {
            const alt = window.prompt('Keterangan foto (dibaca Google):') ?? '';
            editor.chain().focus().setImage({ src: url, alt }).run();
          }}
        />
      </div>
    </div>
  );
}
