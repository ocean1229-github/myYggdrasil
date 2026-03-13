'use client';

import { useState } from 'react';
import { useFeedbackStore } from '@/store/feedbackStore';
import { HiPlus, HiTrash, HiMagnifyingGlass, HiLightBulb, HiChatBubbleBottomCenterText } from 'react-icons/hi2';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Feedback } from '@/types';

export default function FeedbackTab({ projectId }: { projectId: string }) {
  const { getFeedbacksByProject, addFeedback, deleteFeedback } = useFeedbackStore();
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState<Feedback['type']>('feedback');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  const feedbacks = getFeedbacksByProject(projectId);
  const filtered = search
    ? feedbacks.filter(
        (f) =>
          f.title.toLowerCase().includes(search.toLowerCase()) ||
          f.content.toLowerCase().includes(search.toLowerCase()) ||
          f.tags.some((t) => t.includes(search.toLowerCase()))
      )
    : feedbacks;

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;
    addFeedback(projectId, title, content, formType, tags);
    setTitle('');
    setContent('');
    setTags([]);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">피드백 & 학습 기록</h3>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <HiPlus size={16} />
          새 기록
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="피드백 검색..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="rounded-xl border border-slate-700 bg-slate-900 p-5 space-y-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFormType('feedback')}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                formType === 'feedback'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <HiChatBubbleBottomCenterText size={14} />
              피드백
            </button>
            <button
              onClick={() => setFormType('learning')}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                formType === 'learning'
                  ? 'bg-amber-500/20 text-amber-400'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <HiLightBulb size={14} />
              배운 점
            </button>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목"
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="내용을 작성하세요..."
            rows={4}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <div>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                placeholder="태그 추가 (Enter)"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                  >
                    #{tag}
                    <button onClick={() => setTags(tags.filter((t) => t !== tag))} className="text-slate-500 hover:text-red-400">
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <button onClick={handleSubmit} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700">
              저장
            </button>
            <button onClick={() => setShowForm(false)} className="rounded-lg px-4 py-2 text-sm text-slate-400 hover:bg-slate-800">
              취소
            </button>
          </div>
        </div>
      )}

      {/* List */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((fb) => (
            <div key={fb.id} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {fb.type === 'feedback' ? (
                    <HiChatBubbleBottomCenterText size={16} className="text-blue-400" />
                  ) : (
                    <HiLightBulb size={16} className="text-amber-400" />
                  )}
                  <h4 className="text-sm font-semibold text-white">{fb.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">
                    {format(new Date(fb.createdAt), 'M/d', { locale: ko })}
                  </span>
                  <button
                    onClick={() => deleteFeedback(fb.id)}
                    className="rounded p-1 text-slate-600 hover:text-red-400"
                  >
                    <HiTrash size={14} />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-300 whitespace-pre-wrap">{fb.content}</p>
              {fb.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {fb.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        !showForm && (
          <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center">
            <HiLightBulb size={28} className="mx-auto mb-2 text-slate-600" />
            <p className="text-sm text-slate-500">아직 기록이 없습니다</p>
            <p className="text-xs text-slate-600 mt-1">프로젝트 경험을 기록하여 지식 자산으로 만드세요</p>
          </div>
        )
      )}
    </div>
  );
}
