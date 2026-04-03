'use client';

import { useState } from 'react';
import { useReadmeStore, Badge } from '@/store/readme-store';
import { PRESET_BADGES } from '@/lib/templates';
import { Plus, X, Shield } from 'lucide-react';

export default function BadgePicker() {
  const { data, addBadge, removeBadge } = useReadmeStore();
  const [showCustom, setShowCustom] = useState(false);
  const [custom, setCustom] = useState({ label: '', imageUrl: '', url: '' });
  const [owner, setOwner] = useState('');
  const [repo, setRepo] = useState('');
  const [pkg, setPkg] = useState('');

  function addPreset(preset: typeof PRESET_BADGES[0]) {
    const badge: Badge = {
      id: `${preset.label}-${Date.now()}`,
      label: preset.label,
      imageUrl: preset.imageUrl
        .replace('{owner}', owner || 'username')
        .replace('{repo}', repo || 'repo')
        .replace('{package}', pkg || 'package'),
      url: preset.urlTemplate
        .replace('{owner}', owner || 'username')
        .replace('{repo}', repo || 'repo')
        .replace('{package}', pkg || 'package'),
    };
    addBadge(badge);
  }

  function addCustomBadge() {
    if (!custom.label || !custom.imageUrl) return;
    addBadge({ ...custom, id: `custom-${Date.now()}` });
    setCustom({ label: '', imageUrl: '', url: '' });
    setShowCustom(false);
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
        <Shield size={14} /> Badges
      </h3>

      {/* GitHub/npm context */}
      <div className="grid grid-cols-3 gap-2">
        <input
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          placeholder="owner"
          className="rounded-lg px-2 py-1.5 text-xs border outline-none"
          style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        />
        <input
          value={repo}
          onChange={(e) => setRepo(e.target.value)}
          placeholder="repo"
          className="rounded-lg px-2 py-1.5 text-xs border outline-none"
          style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        />
        <input
          value={pkg}
          onChange={(e) => setPkg(e.target.value)}
          placeholder="npm package"
          className="rounded-lg px-2 py-1.5 text-xs border outline-none"
          style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
        />
      </div>

      {/* Preset badges */}
      <div className="flex flex-wrap gap-1.5">
        {PRESET_BADGES.map((preset) => (
          <button
            key={preset.label}
            onClick={() => addPreset(preset)}
            className="px-2.5 py-1 rounded-full text-xs border transition-colors hover:opacity-80"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
          >
            + {preset.label}
          </button>
        ))}
      </div>

      {/* Active badges */}
      {data.badges.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.badges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs border"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
            >
              <span>{badge.label}</span>
              <button onClick={() => removeBadge(badge.id)} className="hover:opacity-60">
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Custom badge */}
      <button
        onClick={() => setShowCustom(!showCustom)}
        className="text-xs flex items-center gap-1 transition-colors"
        style={{ color: 'var(--accent)' }}
      >
        <Plus size={12} /> Add custom badge
      </button>
      {showCustom && (
        <div className="space-y-2 p-3 rounded-lg border" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
          <input
            value={custom.label}
            onChange={(e) => setCustom({ ...custom, label: e.target.value })}
            placeholder="Label"
            className="w-full rounded px-2 py-1.5 text-xs border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
          <input
            value={custom.imageUrl}
            onChange={(e) => setCustom({ ...custom, imageUrl: e.target.value })}
            placeholder="Image URL (shields.io)"
            className="w-full rounded px-2 py-1.5 text-xs border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
          <input
            value={custom.url}
            onChange={(e) => setCustom({ ...custom, url: e.target.value })}
            placeholder="Link URL"
            className="w-full rounded px-2 py-1.5 text-xs border outline-none"
            style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}
          />
          <button
            onClick={addCustomBadge}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-white"
            style={{ background: 'var(--accent)' }}
          >
            Add Badge
          </button>
        </div>
      )}
    </div>
  );
}
