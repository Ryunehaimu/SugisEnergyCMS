'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import 'react-quill-new/dist/quill.snow.css';
import { toHtml } from '@/lib/richtext';

const ReactQuill = dynamic(() => import('react-quill-new'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-32 bg-gray-50 border border-gray-200 rounded-lg animate-pulse" />
  ),
});

const MODULES = {
  toolbar: [
    [{ header: [false, 2, 3] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ color: [] }, { background: [] }],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ align: [] }],
    ['link'],
    ['clean'],
  ],
};

export default function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  // Normalize legacy plain-text values once so Quill shows paragraphs.
  const html = useMemo(() => toHtml(value), [value]);
  return (
    <div className="rich-text-editor">
      <ReactQuill
        theme="snow"
        value={html}
        onChange={(v) => onChange(v === '<p><br></p>' ? '' : v)}
        modules={MODULES}
      />
    </div>
  );
}
