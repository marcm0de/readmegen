'use client';

import { useState } from 'react';
import { useReadmeStore, Screenshot } from '@/store/readme-store';
import { Image, Plus, X } from 'lucide-react';

export default function ScreenshotBuilder() {
  const { data, addScreenshot, removeScreenshot } = useReadmeStore();
  const [form, setForm] = useState({ url: '', alt: '', caption: '' });

  function add() {
    if (!form.url) return;
    const ss: Screenshot = { ...form, id: `ss-${Date.now()}` };
    addScreenshot(ss);
    setForm({ url: '', alt: '', caption: '' });
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
        <Image size={14} /> Screenshots
      </h3>

      {data.screenshots.length > 0 && (
        <div className="space-y-2">
          {data.screenshots.map((ss) => (
            <div
              key={ss.id}
              className="flex items-center justify-between p-2 rounded-lg border text-xs"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
            >
              <div className="truncate flex-1">
                <span className="font-medium">{ss.alt || 'Screenshot'}</span>
                <span className="ml-2" style={{ color: 'var(--text-secondary)' }}>{ss.url}</span>
              </div>
              <button onClick={() => removeScreenshot(ss.id)} className="ml-2 hover:opacity-60">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2 p-3 rounded-lg border" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
        <input
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          placeholder="Image URL"
          className="w-full rounded px-2 py-1.5 text-xs border outline-none"
          style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            value={form.alt}
            onChange={(e) => setForm({ ...form, alt: e.target.value })}
            placeholder="Alt text"
            className="rounded px-2 py-1.5 text-xs border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
          <input
            value={form.caption}
            onChange={(e) => setForm({ ...form, caption: e.target.value })}
            placeholder="Caption (optional)"
            className="rounded px-2 py-1.5 text-xs border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
        </div>
        <button
          onClick={add}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white"
          style={{ background: 'var(--accent)' }}
        >
          <Plus size={12} /> Add Screenshot
        </button>
      </div>
    </div>
  );
}
