'use client';

import { useState } from 'react';
import { format, startOfWeek, endOfWeek } from 'date-fns';
import { ko } from 'date-fns/locale';
import { useSnippetStore } from '@/store/snippetStore';
import SnippetEditor from '@/components/snippets/SnippetEditor';
import SnippetList from '@/components/snippets/SnippetList';

const WEEKLY_SECTIONS = [
  { key: '이번 주 성과', label: '이번 주 성과', placeholder: '이번 주 주요 성과를 작성하세요...' },
  { key: '다음 주 계획', label: '다음 주 계획', placeholder: '다음 주 계획을 작성하세요...' },
  { key: '주요 이슈/배운 점', label: '주요 이슈 / 배운 점', placeholder: '이번 주 이슈나 배운 점을 정리하세요...' },
];

export default function WeeklySnippetPage() {
  const now = new Date();
  const weekStart = format(startOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd');
  const [date, setDate] = useState(weekStart);
  const { addSnippet, updateSnippet, getSnippetByDate, getSnippetsByType } = useSnippetStore();

  const existing = getSnippetByDate('weekly', date);
  const allWeekly = getSnippetsByType('weekly');

  const weekEnd = format(endOfWeek(new Date(date), { weekStartsOn: 1 }), 'M/d');
  const weekStartLabel = format(new Date(date), 'M/d');

  const handleSave = (content: Record<string, string>) => {
    if (existing) {
      updateSnippet(existing.id, content);
    } else {
      addSnippet('weekly', content, date);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Weekly 스니펫</h1>
        <p className="mt-1 text-sm text-slate-400">
          주간 업무를 정리하세요 ({weekStartLabel} ~ {weekEnd})
        </p>
      </div>

      <div>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <SnippetEditor
          sections={WEEKLY_SECTIONS}
          initialContent={existing?.content}
          onSave={handleSave}
        />
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">이전 기록</h2>
        <SnippetList snippets={allWeekly} />
      </div>
    </div>
  );
}
