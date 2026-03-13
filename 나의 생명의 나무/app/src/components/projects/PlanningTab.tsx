'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiSparkles, HiDocumentPlus, HiDocumentText, HiChatBubbleLeftRight } from 'react-icons/hi2';
import { useManifestStore } from '@/store/manifestStore';
import ManifestEditor from './manifest/ManifestEditor';
import QnAMemo from './manifest/QnAMemo';
import { ManifestDocument } from '@/types';

const DOC_TYPE_LABELS: Record<string, string> = {
  prd: 'PRD',
  workflow: '워크플로우',
  'dev-spec': '개발지시서',
  'data-structure': '데이터 구조서',
  qna: 'Q&A 메모',
};

const DOC_TYPE_ICONS: Record<string, string> = {
  prd: '📋',
  workflow: '🔄',
  'dev-spec': '⚙️',
  'data-structure': '🗄️',
  qna: '💬',
};

export default function PlanningTab({ projectId }: { projectId: string }) {
  const { getDocumentsByProject, addDocument, deleteDocument } = useManifestStore();
  const [editingDoc, setEditingDoc] = useState<ManifestDocument | null>(null);
  const [showNewMenu, setShowNewMenu] = useState(false);
  const [showQnA, setShowQnA] = useState(false);

  const documents = getDocumentsByProject(projectId);

  const handleNewDoc = (type: ManifestDocument['type']) => {
    const doc = addDocument(projectId, type, `새 ${DOC_TYPE_LABELS[type]}`);
    setEditingDoc(doc);
    setShowNewMenu(false);
  };

  if (editingDoc) {
    return (
      <ManifestEditor
        document={editingDoc}
        onClose={() => setEditingDoc(null)}
      />
    );
  }

  if (showQnA) {
    return (
      <div>
        <button
          onClick={() => setShowQnA(false)}
          className="mb-4 text-sm text-indigo-400 hover:text-indigo-300"
        >
          ← 기획 목록으로
        </button>
        <QnAMemo projectId={projectId} />
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* DNA Galaxy Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-violet-500/10 p-2.5">
            <HiSparkles size={22} className="text-violet-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">기업 DNA 은하</h3>
            <p className="text-xs text-slate-400">워크플로우와 데이터 구조를 3D로 시각화</p>
          </div>
        </div>
        <Link
          href={`/projects/${projectId}/galaxy`}
          className="flex w-full items-center justify-center rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
        >
          3D 시각화 보기
        </Link>
      </div>

      {/* Q&A Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-amber-500/10 p-2.5">
            <HiChatBubbleLeftRight size={22} className="text-amber-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">고객사 Q&A</h3>
            <p className="text-xs text-slate-400">요구사항 파악을 위한 질문지</p>
          </div>
        </div>
        <button
          onClick={() => setShowQnA(true)}
          className="flex w-full items-center justify-center rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-700"
        >
          질문지 관리
        </button>
      </div>

      {/* Documents Section - Full Width */}
      <div className="lg:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">매니페스트 문서</h3>
          <div className="relative">
            <button
              onClick={() => setShowNewMenu(!showNewMenu)}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <HiDocumentPlus size={16} />
              새 문서 작성
            </button>
            {showNewMenu && (
              <div className="absolute right-0 top-full z-10 mt-2 w-48 rounded-xl border border-slate-700 bg-slate-800 py-1 shadow-xl">
                {(['prd', 'workflow', 'dev-spec', 'data-structure'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => handleNewDoc(type)}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700"
                  >
                    <span>{DOC_TYPE_ICONS[type]}</span>
                    {DOC_TYPE_LABELS[type]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {documents.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {documents.map((doc) => (
              <div
                key={doc.id}
                onClick={() => setEditingDoc(doc)}
                className="cursor-pointer rounded-xl border border-slate-800 bg-slate-900 p-4 transition-all hover:border-slate-700"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{DOC_TYPE_ICONS[doc.type]}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{doc.title}</p>
                      <p className="text-xs text-slate-500">{DOC_TYPE_LABELS[doc.type]}</p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteDocument(doc.id);
                    }}
                    className="text-xs text-slate-600 hover:text-red-400"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/50 py-12 text-center">
            <HiDocumentText size={32} className="mx-auto mb-2 text-slate-600" />
            <p className="text-sm text-slate-500">아직 작성된 문서가 없습니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
