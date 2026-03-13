'use client';

import { useState } from 'react';
import { Snippet } from '@/types';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { HiChevronDown, HiChevronRight, HiMagnifyingGlass } from 'react-icons/hi2';

interface SnippetListProps {
  snippets: Snippet[];
}

export default function SnippetList({ snippets }: SnippetListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filtered = snippets.filter((s) =>
    search
      ? Object.values(s.content).some((v) => v.toLowerCase().includes(search.toLowerCase()))
      : true
  );

  if (snippets.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/50 py-12 text-center">
        <p className="text-sm text-slate-500">아직 작성된 스니펫이 없습니다</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="스니펫 검색..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {filtered.map((snippet) => (
        <div
          key={snippet.id}
          className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden"
        >
          <button
            onClick={() => setExpandedId(expandedId === snippet.id ? null : snippet.id)}
            className="flex w-full items-center justify-between px-5 py-3 text-left hover:bg-slate-800/50"
          >
            <div className="flex items-center gap-3">
              {expandedId === snippet.id ? (
                <HiChevronDown size={16} className="text-slate-400" />
              ) : (
                <HiChevronRight size={16} className="text-slate-400" />
              )}
              <span className="text-sm font-medium text-white">
                {format(new Date(snippet.date), 'yyyy년 M월 d일', { locale: ko })}
              </span>
            </div>
            <span className="text-xs text-slate-500">
              {format(new Date(snippet.createdAt), 'HH:mm')}
            </span>
          </button>

          {expandedId === snippet.id && (
            <div className="border-t border-slate-800 px-5 py-4 space-y-3">
              {Object.entries(snippet.content).map(([key, value]) => (
                <div key={key}>
                  <p className="text-xs font-medium text-indigo-400 mb-1">{key}</p>
                  <p className="text-sm text-slate-300 whitespace-pre-wrap">{value || '-'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
