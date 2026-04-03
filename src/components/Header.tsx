'use client';

import { useReadmeStore } from '@/store/readme-store';
import { Moon, Sun, FileText, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const { darkMode, toggleDarkMode, reset } = useReadmeStore();

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            className="p-2 rounded-xl"
            style={{ background: 'var(--accent-light)' }}
          >
            <FileText size={24} style={{ color: 'var(--accent)' }} />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold">ReadmeGen</h1>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Beautiful READMEs in seconds
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="p-2 rounded-lg transition-colors hover:opacity-80"
            style={{ background: 'var(--bg-secondary)' }}
            title="Reset"
          >
            <RotateCcw size={18} />
          </button>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg transition-colors hover:opacity-80"
            style={{ background: 'var(--bg-secondary)' }}
            title="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
