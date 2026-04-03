'use client';

import { useMemo, useState } from 'react';
import { useReadmeStore } from '@/store/readme-store';
import { generateMarkdown } from '@/lib/templates';
import { Copy, Download, Check } from 'lucide-react';

export default function RawMarkdown() {
  const { data, activeTemplate } = useReadmeStore();
  const markdown = useMemo(() => generateMarkdown(data, activeTemplate), [data, activeTemplate]);
  const [copied, setCopied] = useState(false);

  function copyToClipboard() {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadFile() {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="relative h-full">
      <div className="sticky top-0 flex gap-2 p-3 border-b" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-colors"
          style={{ background: copied ? 'var(--success)' : 'var(--accent)' }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Markdown'}
        </button>
        <button
          onClick={downloadFile}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors hover:opacity-80"
          style={{ borderColor: 'var(--border)' }}
        >
          <Download size={14} /> Download .md
        </button>
      </div>
      <pre
        className="p-4 text-sm overflow-auto font-mono whitespace-pre-wrap"
        style={{ color: 'var(--text)', background: 'var(--bg)' }}
      >
        {markdown}
      </pre>
    </div>
  );
}
