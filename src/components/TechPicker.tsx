'use client';

import { useReadmeStore } from '@/store/readme-store';
import { TECH_BADGES } from '@/lib/templates';
import { Cpu } from 'lucide-react';

const techs = Object.keys(TECH_BADGES);

export default function TechPicker() {
  const { data, toggleTech } = useReadmeStore();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
        <Cpu size={14} /> Tech Stack
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {techs.map((tech) => {
          const active = data.techStack.includes(tech);
          return (
            <button
              key={tech}
              onClick={() => toggleTech(tech)}
              className="px-2.5 py-1 rounded-full text-xs border transition-all"
              style={{
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                background: active ? 'var(--accent-light)' : 'var(--bg-secondary)',
                color: active ? 'var(--accent)' : 'var(--text)',
                fontWeight: active ? 600 : 400,
              }}
            >
              {tech}
            </button>
          );
        })}
      </div>
    </div>
  );
}
