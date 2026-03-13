'use client';

import { useState } from 'react';

interface Section {
  key: string;
  label: string;
  placeholder: string;
}

interface SnippetEditorProps {
  sections: Section[];
  initialContent?: Record<string, string>;
  onSave: (content: Record<string, string>) => void;
}

export default function SnippetEditor({ sections, initialContent, onSave }: SnippetEditorProps) {
  const [content, setContent] = useState<Record<string, string>>(initialContent || {});
  const [saved, setSaved] = useState(false);

  const handleChange = (key: string, value: string) => {
    setContent((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    onSave(content);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-5">
      {sections.map((section) => (
        <div key={section.key}>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            {section.label}
          </label>
          <textarea
            value={content[section.key] || ''}
            onChange={(e) => handleChange(section.key, e.target.value)}
            placeholder={section.placeholder}
            rows={4}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      ))}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          저장
        </button>
        {saved && <span className="text-sm text-emerald-400">저장되었습니다</span>}
      </div>
    </div>
  );
}
