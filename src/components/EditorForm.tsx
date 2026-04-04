'use client';

import { useReadmeStore, TemplateName } from '@/store/readme-store';
import BadgePicker from './BadgePicker';
import TechPicker from './TechPicker';
import ScreenshotBuilder from './ScreenshotBuilder';
import ImportPackageJson from './ImportPackageJson';
import { LICENSE_OPTIONS } from '@/lib/templates';
import { Layout, Zap, BookOpen, Award } from 'lucide-react';

const templates: { name: TemplateName; label: string; desc: string; icon: React.ReactNode }[] = [
  { name: 'minimal', label: 'Minimal', desc: 'Clean & simple', icon: <Zap size={16} /> },
  { name: 'standard', label: 'Standard', desc: 'Well-structured', icon: <Layout size={16} /> },
  { name: 'detailed', label: 'Detailed', desc: 'Comprehensive', icon: <BookOpen size={16} /> },
  { name: 'awesome', label: 'Awesome', desc: 'Best-of style', icon: <Award size={16} /> },
];

function Input({ label, value, onChange, placeholder, textarea }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; textarea?: boolean;
}) {
  const shared = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    placeholder,
    className: 'w-full rounded-lg px-3 py-2 text-sm border outline-none focus:ring-2 transition-all',
    style: { background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)', '--tw-ring-color': 'var(--accent)' } as React.CSSProperties,
  };
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</label>
      {textarea ? <textarea rows={5} {...shared} /> : <input {...shared} />}
    </div>
  );
}

export default function EditorForm() {
  const { data, setData, activeTemplate, setTemplate } = useReadmeStore();

  return (
    <div className="space-y-6 p-4">
      {/* Template Picker */}
      <div>
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>Template</h3>
        <div className="grid grid-cols-2 gap-2">
          {templates.map((t) => (
            <button
              key={t.name}
              onClick={() => setTemplate(t.name)}
              className="p-3 rounded-xl border text-left transition-all"
              style={{
                borderColor: activeTemplate === t.name ? 'var(--accent)' : 'var(--border)',
                background: activeTemplate === t.name ? 'var(--accent-light)' : 'var(--bg-secondary)',
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span style={{ color: activeTemplate === t.name ? 'var(--accent)' : 'var(--text-secondary)' }}>{t.icon}</span>
                <span className="font-medium text-sm">{t.label}</span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Import from package.json */}
      <ImportPackageJson />

      {/* Basic Info */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Basic Info</h3>
        <Input label="Project Name" value={data.projectName} onChange={(v) => setData({ projectName: v })} placeholder="My Awesome Project" />
        <Input label="Description" value={data.description} onChange={(v) => setData({ description: v })} placeholder="A brief description of your project" />
        <Input label="Logo URL" value={data.logoUrl} onChange={(v) => setData({ logoUrl: v })} placeholder="https://example.com/logo.png" />
      </div>

      {/* Badges */}
      <BadgePicker />

      {/* Tech Stack */}
      <TechPicker />

      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Content</h3>
        <Input label="Features" value={data.features} onChange={(v) => setData({ features: v })} placeholder="- ✨ Feature 1&#10;- 🚀 Feature 2" textarea />
        <Input label="Prerequisites" value={data.prerequisites} onChange={(v) => setData({ prerequisites: v })} placeholder="- Node.js >= 18&#10;- npm" textarea />
        <Input label="Installation" value={data.installation} onChange={(v) => setData({ installation: v })} placeholder="npm install my-package" textarea />
        <Input label="Usage" value={data.usage} onChange={(v) => setData({ usage: v })} placeholder="```js\nimport { something } from 'my-package';\n```" textarea />
      </div>

      {/* Screenshots */}
      <ScreenshotBuilder />

      {/* Contributing & License */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Contributing & License</h3>
        <Input label="Contributing" value={data.contributing} onChange={(v) => setData({ contributing: v })} textarea />
        <div className="space-y-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>License</label>
          <select
            value={data.license}
            onChange={(e) => setData({ license: e.target.value })}
            className="w-full rounded-lg px-3 py-2 text-sm border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            {LICENSE_OPTIONS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Author */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Author</h3>
        <Input label="Name" value={data.authorName} onChange={(v) => setData({ authorName: v })} placeholder="John Doe" />
        <Input label="GitHub Username" value={data.authorGithub} onChange={(v) => setData({ authorGithub: v })} placeholder="johndoe" />
        <Input label="Acknowledgments" value={data.acknowledgments} onChange={(v) => setData({ acknowledgments: v })} placeholder="- [Shields.io](https://shields.io)&#10;- [Choose an Open Source License](https://choosealicense.com)" textarea />
      </div>
    </div>
  );
}
