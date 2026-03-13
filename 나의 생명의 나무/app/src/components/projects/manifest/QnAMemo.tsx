'use client';

import { useState } from 'react';
import { useManifestStore } from '@/store/manifestStore';
import { HiPlus, HiTrash } from 'react-icons/hi2';

const TEMPLATE_QUESTIONS = [
  '무엇을 원하시나요?',
  '왜 이것이 중요한가요?',
  '현재 어떻게 처리하고 있나요?',
  '이상적인 결과물은 무엇인가요?',
  '제약 조건이 있나요?',
];

export default function QnAMemo({ projectId }: { projectId: string }) {
  const { getQnAByProject, addQnA, updateQnA, deleteQnA } = useManifestStore();
  const [customQuestion, setCustomQuestion] = useState('');

  const qnas = getQnAByProject(projectId);

  const handleAddTemplate = (q: string) => {
    if (!qnas.some((qna) => qna.question === q)) {
      addQnA(projectId, q);
    }
  };

  const handleAddCustom = () => {
    if (customQuestion.trim()) {
      addQnA(projectId, customQuestion.trim());
      setCustomQuestion('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white">고객사 Q&A 메모</h2>
        <p className="mt-1 text-sm text-slate-400">요구사항을 심층적으로 파악하기 위한 질문지입니다</p>
      </div>

      {/* Template Questions */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
        <h3 className="mb-3 text-sm font-semibold text-slate-300">템플릿 질문 추가</h3>
        <div className="flex flex-wrap gap-2">
          {TEMPLATE_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => handleAddTemplate(q)}
              className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-300 hover:border-indigo-500 hover:text-indigo-400"
            >
              + {q}
            </button>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
            placeholder="커스텀 질문 추가..."
            className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <button
            onClick={handleAddCustom}
            className="rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white hover:bg-indigo-700"
          >
            <HiPlus size={16} />
          </button>
        </div>
      </div>

      {/* Q&A List */}
      <div className="space-y-4">
        {qnas.map((qna) => (
          <div key={qna.id} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="mb-3 flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-indigo-400">Q.</span>
                <p className="text-sm font-medium text-white">{qna.question}</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={qna.importance}
                  onChange={(e) => updateQnA(qna.id, { importance: e.target.value as 'high' | 'medium' | 'low' })}
                  className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-slate-300 focus:outline-none"
                >
                  <option value="high">높음</option>
                  <option value="medium">보통</option>
                  <option value="low">낮음</option>
                </select>
                <button
                  onClick={() => deleteQnA(qna.id)}
                  className="rounded p-1 text-slate-600 hover:text-red-400"
                >
                  <HiTrash size={14} />
                </button>
              </div>
            </div>
            <textarea
              value={qna.answer}
              onChange={(e) => updateQnA(qna.id, { answer: e.target.value })}
              placeholder="답변을 기록하세요..."
              rows={3}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        ))}
        {qnas.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 py-8 text-center">
            <p className="text-sm text-slate-500">질문을 추가하여 고객사 요구사항을 기록하세요</p>
          </div>
        )}
      </div>
    </div>
  );
}
