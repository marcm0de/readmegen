'use client';

import { useEffect } from 'react';
import { useReadmeStore } from '@/store/readme-store';
import Header from '@/components/Header';
import EditorForm from '@/components/EditorForm';
import MarkdownPreview from '@/components/MarkdownPreview';
import RawMarkdown from '@/components/RawMarkdown';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Code, Edit3 } from 'lucide-react';

const tabs = [
  { key: 'editor' as const, label: 'Editor', icon: <Edit3 size={14} /> },
  { key: 'preview' as const, label: 'Preview', icon: <Eye size={14} /> },
  { key: 'raw' as const, label: 'Raw', icon: <Code size={14} /> },
];

export default function Home() {
  const { darkMode, activeTab, setActiveTab } = useReadmeStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <Header />
      <div className="max-w-7xl mx-auto">
        {/* Mobile tabs */}
        <div className="md:hidden flex border-b" style={{ borderColor: 'var(--border)' }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-medium transition-colors relative"
              style={{ color: activeTab === tab.key ? 'var(--accent)' : 'var(--text-secondary)' }}
            >
              {tab.icon} {tab.label}
              {activeTab === tab.key && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ background: 'var(--accent)' }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row" style={{ minHeight: 'calc(100vh - 64px)' }}>
          {/* Editor Panel */}
          <div
            className={`md:w-[45%] md:border-r overflow-y-auto ${activeTab !== 'editor' ? 'hidden md:block' : ''}`}
            style={{ borderColor: 'var(--border)', maxHeight: 'calc(100vh - 64px)' }}
          >
            <EditorForm />
          </div>

          {/* Preview/Raw Panel */}
          <div
            className={`md:w-[55%] overflow-y-auto ${activeTab === 'editor' ? 'hidden md:block' : ''}`}
            style={{ maxHeight: 'calc(100vh - 64px)' }}
          >
            {/* Desktop sub-tabs */}
            <div className="hidden md:flex border-b sticky top-0 z-10" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
              {[tabs[1], tabs[2]].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors relative"
                  style={{ color: (activeTab === tab.key || (activeTab === 'editor' && tab.key === 'preview')) ? 'var(--accent)' : 'var(--text-secondary)' }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab === 'raw' ? 'raw' : 'preview'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {activeTab === 'raw' ? <RawMarkdown /> : <MarkdownPreview />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
