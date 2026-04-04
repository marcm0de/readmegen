'use client';

import { useState } from 'react';
import { useReadmeStore } from '@/store/readme-store';
import { Package, Upload, ChevronDown, ChevronUp, Check, AlertCircle } from 'lucide-react';

interface ParsedPackageInfo {
  projectName?: string;
  description?: string;
  authorName?: string;
  authorGithub?: string;
  license?: string;
  installation?: string;
  prerequisites?: string;
  techStack: string[];
  features?: string;
}

const KNOWN_TECH: Record<string, string> = {
  react: 'React',
  'react-dom': 'React',
  next: 'Next.js',
  vue: 'Vue.js',
  nuxt: 'Nuxt',
  svelte: 'Svelte',
  angular: 'Angular',
  express: 'Express',
  fastify: 'Fastify',
  koa: 'Koa',
  'socket.io': 'Socket.io',
  tailwindcss: 'Tailwind CSS',
  '@tailwindcss/postcss': 'Tailwind CSS',
  typescript: 'TypeScript',
  prisma: 'Prisma',
  '@prisma/client': 'Prisma',
  mongoose: 'MongoDB',
  mongodb: 'MongoDB',
  pg: 'PostgreSQL',
  mysql2: 'MySQL',
  redis: 'Redis',
  graphql: 'GraphQL',
  'apollo-server': 'Apollo GraphQL',
  jest: 'Jest',
  vitest: 'Vitest',
  cypress: 'Cypress',
  playwright: 'Playwright',
  eslint: 'ESLint',
  prettier: 'Prettier',
  docker: 'Docker',
  'framer-motion': 'Framer Motion',
  zustand: 'Zustand',
  redux: 'Redux',
  '@reduxjs/toolkit': 'Redux Toolkit',
  axios: 'Axios',
  firebase: 'Firebase',
  supabase: 'Supabase',
  '@supabase/supabase-js': 'Supabase',
  stripe: 'Stripe',
  'three': 'Three.js',
  'd3': 'D3.js',
  'chart.js': 'Chart.js',
  webpack: 'Webpack',
  vite: 'Vite',
  esbuild: 'esbuild',
  rollup: 'Rollup',
};

function parsePackageJson(raw: string): ParsedPackageInfo | null {
  try {
    const pkg = JSON.parse(raw);
    const info: ParsedPackageInfo = { techStack: [] };

    // Basic info
    if (pkg.name) info.projectName = pkg.name;
    if (pkg.description) info.description = pkg.description;
    if (pkg.license) info.license = pkg.license;

    // Author
    if (typeof pkg.author === 'string') {
      const match = pkg.author.match(/^([^<(]+)/);
      if (match) info.authorName = match[1].trim();
    } else if (pkg.author?.name) {
      info.authorName = pkg.author.name;
    }

    // GitHub from repository
    if (pkg.repository) {
      const repoUrl = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository.url;
      if (repoUrl) {
        const ghMatch = repoUrl.match(/github\.com[/:]([\w-]+)/);
        if (ghMatch) info.authorGithub = ghMatch[1];
      }
    }

    // Detect tech from deps
    const allDeps = {
      ...pkg.dependencies,
      ...pkg.devDependencies,
    };

    const seen = new Set<string>();
    for (const depName of Object.keys(allDeps || {})) {
      const tech = KNOWN_TECH[depName];
      if (tech && !seen.has(tech)) {
        seen.add(tech);
        info.techStack.push(tech);
      }
    }

    // Installation command
    const hasYarn = pkg.packageManager?.startsWith('yarn');
    const hasPnpm = pkg.packageManager?.startsWith('pnpm');
    const pm = hasPnpm ? 'pnpm' : hasYarn ? 'yarn' : 'npm';
    info.installation = `git clone https://github.com/${info.authorGithub || 'username'}/${pkg.name || 'repo'}.git\ncd ${pkg.name || 'repo'}\n${pm} install`;

    // Prerequisites
    if (pkg.engines?.node) {
      info.prerequisites = `- Node.js ${pkg.engines.node}\n- ${pm}`;
    } else {
      info.prerequisites = `- Node.js >= 18\n- ${pm}`;
    }

    // Scripts as features hint
    const scripts = Object.keys(pkg.scripts || {});
    if (scripts.length > 0) {
      const useful = scripts.filter(s => !['test', 'lint', 'build', 'start', 'dev', 'prepare', 'postinstall'].includes(s));
      if (useful.length > 0) {
        info.features = useful.map(s => `- \`${pm} run ${s}\` — ${s}`).join('\n');
      }
    }

    return info;
  } catch {
    return null;
  }
}

export default function ImportPackageJson() {
  const [isOpen, setIsOpen] = useState(false);
  const [rawJson, setRawJson] = useState('');
  const [parsed, setParsed] = useState<ParsedPackageInfo | null>(null);
  const [error, setError] = useState('');
  const [imported, setImported] = useState(false);
  const { setData, toggleTech } = useReadmeStore();

  const handleParse = () => {
    setError('');
    setImported(false);
    const result = parsePackageJson(rawJson);
    if (!result) {
      setError('Invalid JSON. Please paste a valid package.json.');
      setParsed(null);
      return;
    }
    setParsed(result);
  };

  const handleImport = () => {
    if (!parsed) return;

    const updates: Record<string, string> = {};
    if (parsed.projectName) updates.projectName = parsed.projectName;
    if (parsed.description) updates.description = parsed.description;
    if (parsed.authorName) updates.authorName = parsed.authorName;
    if (parsed.authorGithub) updates.authorGithub = parsed.authorGithub;
    if (parsed.license) updates.license = parsed.license;
    if (parsed.installation) updates.installation = parsed.installation;
    if (parsed.prerequisites) updates.prerequisites = parsed.prerequisites;
    if (parsed.features) updates.features = parsed.features;

    setData(updates);

    // Toggle tech stack items
    for (const tech of parsed.techStack) {
      toggleTech(tech);
    }

    setImported(true);
  };

  return (
    <div className="space-y-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl border transition-all"
        style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))',
          borderColor: 'rgba(99, 102, 241, 0.3)',
          color: 'var(--accent)',
        }}
      >
        <div className="flex items-center gap-2">
          <Package size={16} />
          <span className="text-sm font-medium">Import from package.json</span>
        </div>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {isOpen && (
        <div
          className="rounded-xl border p-4 space-y-3"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Paste your <code className="px-1.5 py-0.5 rounded" style={{ background: 'var(--bg)' }}>package.json</code> to auto-fill project name, description, tech stack, and more.
          </p>

          <textarea
            value={rawJson}
            onChange={(e) => {
              setRawJson(e.target.value);
              setParsed(null);
              setImported(false);
              setError('');
            }}
            placeholder='{\n  "name": "my-project",\n  "version": "1.0.0",\n  "description": "...",\n  ...\n}'
            className="w-full h-40 p-3 font-mono text-xs rounded-lg border focus:outline-none focus:ring-2 resize-none"
            style={{
              background: 'var(--bg)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
              '--tw-ring-color': 'var(--accent)',
            } as React.CSSProperties}
          />

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-xs">
              <AlertCircle size={14} />
              {error}
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleParse}
              disabled={!rawJson.trim()}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-40"
              style={{ background: 'var(--accent)', color: 'white' }}
            >
              <Upload size={14} />
              Parse
            </button>
          </div>

          {parsed && (
            <div className="space-y-2 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
              <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Detected info:
              </p>
              <div className="space-y-1 text-xs" style={{ color: 'var(--text)' }}>
                {parsed.projectName && <div>📦 <strong>Name:</strong> {parsed.projectName}</div>}
                {parsed.description && <div>📝 <strong>Description:</strong> {parsed.description}</div>}
                {parsed.authorName && <div>👤 <strong>Author:</strong> {parsed.authorName}</div>}
                {parsed.authorGithub && <div>🔗 <strong>GitHub:</strong> {parsed.authorGithub}</div>}
                {parsed.license && <div>📄 <strong>License:</strong> {parsed.license}</div>}
                {parsed.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {parsed.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                        style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {imported ? (
                <div className="flex items-center gap-2 text-green-500 text-xs font-medium pt-1">
                  <Check size={14} />
                  Imported! Check the form fields above.
                </div>
              ) : (
                <button
                  onClick={handleImport}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
                  style={{ background: '#10b981' }}
                >
                  <Check size={14} />
                  Import All
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
