'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { useSnippetStore } from '@/store/snippetStore';
import SnippetEditor from '@/components/snippets/SnippetEditor';
import SnippetList from '@/components/snippets/SnippetList';

const DAILY_SECTIONS = [
  { key: '오늘 한 일', label: '오늘 한 일', placeholder: '오늘 완료한 업무를 작성하세요...' },
  { key: '내일 할 일', label: '내일 할 일', placeholder: '내일 진행할 업무를 작성하세요...' },
  { key: '메모/이슈', label: '메모 / 이슈', placeholder: '특이사항이나 이슈를 작성하세요...' },
];

export default function DailySnippetPage() {
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const { addSnippet, updateSnippet, getSnippetByDate, getSnippetsByType } = useSnippetStore();

  const existing = getSnippetByDate('daily', date);
  const allDaily = getSnippetsByType('daily');

  const handleSave = (content: Record<string, string>) => {
    if (existing) {
      updateSnippet(existing.id, content);
    } else {
      addSnippet('daily', content, date);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Daily 스니펫</h1>
        <p className="mt-1 text-sm text-slate-400">매일의 업무를 기록하세요</p>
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
          sections={DAILY_SECTIONS}
          initialContent={existing?.content}
          onSave={handleSave}
        />
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">이전 기록</h2>
        <SnippetList snippets={allDaily} />
      </div>
    </div>
  );
}
