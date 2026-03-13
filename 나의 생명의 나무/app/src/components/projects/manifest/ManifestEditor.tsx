'use client';

import { useState } from 'react';
import { ManifestDocument } from '@/types';
import { useManifestStore } from '@/store/manifestStore';
import { HiArrowLeft } from 'react-icons/hi2';

const TYPE_SECTIONS: Record<string, { key: string; label: string; placeholder: string }[]> = {
  prd: [
    { key: 'background', label: '배경', placeholder: '프로젝트의 배경을 설명하세요...' },
    { key: 'goal', label: '목표', placeholder: '달성하고자 하는 목표를 작성하세요...' },
    { key: 'scope', label: '범위', placeholder: '프로젝트의 범위를 정의하세요...' },
    { key: 'funcReq', label: '기능 요구사항', placeholder: '필요한 기능을 나열하세요...' },
    { key: 'nonFuncReq', label: '비기능 요구사항', placeholder: '성능, 보안 등 비기능 요구사항...' },
  ],
  workflow: [
    { key: 'current', label: '현재 프로세스', placeholder: '현재 업무 프로세스를 설명하세요...' },
    { key: 'target', label: '목표 프로세스', placeholder: '자동화 후 목표 프로세스를 설명하세요...' },
    { key: 'autoPoints', label: '자동화 포인트', placeholder: '자동화 대상 지점을 식별하세요...' },
  ],
  'dev-spec': [
    { key: 'techStack', label: '기술 스택', placeholder: '사용할 기술 스택을 나열하세요...' },
    { key: 'apiDesign', label: 'API 설계', placeholder: 'API 엔드포인트와 스펙을 정의하세요...' },
    { key: 'dataModel', label: '데이터 모델', placeholder: '데이터 모델을 설계하세요...' },
    { key: 'steps', label: '구현 단계', placeholder: '구현 단계를 순서대로 작성하세요...' },
  ],
  'data-structure': [
    { key: 'source', label: '데이터 소스', placeholder: '데이터 소스를 설명하세요...' },
    { key: 'schema', label: '스키마', placeholder: '데이터 스키마를 정의하세요...' },
    { key: 'relations', label: '관계도', placeholder: '데이터 간 관계를 설명하세요...' },
    { key: 'transform', label: '변환 로직', placeholder: '데이터 변환 로직을 작성하세요...' },
  ],
};

interface Props {
  document: ManifestDocument;
  onClose: () => void;
}

export default function ManifestEditor({ document: doc, onClose }: Props) {
  const updateDocument = useManifestStore((s) => s.updateDocument);
  const [title, setTitle] = useState(doc.title);
  const [coreFields, setCoreFields] = useState(doc.coreFields);
  const [sections, setSections] = useState(doc.sections);
  const [saved, setSaved] = useState(false);

  const typeSections = TYPE_SECTIONS[doc.type] || [];

  const handleSave = () => {
    updateDocument(doc.id, { title, coreFields, sections });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300"
        >
          <HiArrowLeft size={16} />
          기획 목록으로
        </button>
        <div className="flex items-center gap-3">
          {saved && <span className="text-sm text-emerald-400">저장됨</span>}
          <button
            onClick={handleSave}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            저장
          </button>
        </div>
      </div>

      {/* Title */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-lg font-semibold text-white focus:border-indigo-500 focus:outline-none"
        placeholder="문서 제목"
      />

      {/* Core Fields */}
      <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5 space-y-4">
        <h3 className="text-sm font-semibold text-indigo-400">핵심 질문</h3>
        {[
          { key: 'problem' as const, label: '해결하려는 문제', placeholder: '이 프로젝트가 해결하려는 핵심 문제는?' },
          { key: 'requiredData' as const, label: '필요한 데이터', placeholder: '어떤 데이터가 필요한가?' },
          { key: 'dataLocation' as const, label: '데이터 위치', placeholder: '필요한 데이터는 어디에 있는가?' },
        ].map((field) => (
          <div key={field.key}>
            <label className="mb-1 block text-sm font-medium text-slate-300">{field.label}</label>
            <textarea
              value={coreFields[field.key]}
              onChange={(e) => setCoreFields({ ...coreFields, [field.key]: e.target.value })}
              placeholder={field.placeholder}
              rows={2}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        ))}
      </div>

      {/* Type-specific sections */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-300">상세 내용</h3>
        {typeSections.map((section) => (
          <div key={section.key}>
            <label className="mb-1 block text-sm font-medium text-slate-300">{section.label}</label>
            <textarea
              value={sections[section.key] || ''}
              onChange={(e) => setSections({ ...sections, [section.key]: e.target.value })}
              placeholder={section.placeholder}
              rows={4}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
