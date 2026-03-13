'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { useSnippetStore } from '@/store/snippetStore';
import SnippetEditor from '@/components/snippets/SnippetEditor';
import SnippetList from '@/components/snippets/SnippetList';

const MONTHLY_SECTIONS = [
  { key: '월간 주요 성과', label: '월간 주요 성과', placeholder: '이번 달 주요 성과를 작성하세요...' },
  { key: '프로젝트별 진행 현황', label: '프로젝트별 진행 현황', placeholder: '각 프로젝트의 진행 현황을 정리하세요...' },
  { key: '다음 달 목표', label: '다음 달 목표', placeholder: '다음 달 목표를 작성하세요...' },
  { key: '회고', label: '회고', placeholder: '이번 달을 돌아보며 느낀 점을 작성하세요...' },
];

export default function MonthlySnippetPage() {
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-01'));
  const { addSnippet, updateSnippet, getSnippetByDate, getSnippetsByType } = useSnippetStore();

  const existing = getSnippetByDate('monthly', date);
  const allMonthly = getSnippetsByType('monthly');

  const handleSave = (content: Record<string, string>) => {
    if (existing) {
      updateSnippet(existing.id, content);
    } else {
      addSnippet('monthly', content, date);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Monthly 스니펫</h1>
        <p className="mt-1 text-sm text-slate-400">월간 성과와 회고를 정리하세요</p>
      </div>

      <div>
        <input
          type="month"
          value={date.slice(0, 7)}
          onChange={(e) => setDate(e.target.value + '-01')}
          className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <SnippetEditor
          sections={MONTHLY_SECTIONS}
          initialContent={existing?.content}
          onSave={handleSave}
        />
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">이전 기록</h2>
        <SnippetList snippets={allMonthly} />
      </div>
    </div>
  );
}
