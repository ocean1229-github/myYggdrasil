'use client';

import Link from 'next/link';
import { useGalaxyStore } from '@/store/galaxyStore';
import {
  HiArrowLeft,
  HiTag,
  HiLink,
  HiArrowPath,
  HiCubeTransparent,
} from 'react-icons/hi2';

export default function GalaxyToolbar({ projectId }: { projectId: string }) {
  const { showLabels, showLinks, toggleLabels, toggleLinks, applyForceLayout, loadDemoData, nodes } =
    useGalaxyStore();

  return (
    <div className="flex h-12 items-center justify-between border-b border-slate-800 bg-slate-900 px-4">
      <div className="flex items-center gap-3">
        <Link
          href={`/projects/${projectId}`}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800"
        >
          <HiArrowLeft size={16} />
          프로젝트로 돌아가기
        </Link>
        <span className="text-slate-700">|</span>
        <h2 className="text-sm font-semibold text-white flex items-center gap-2">
          <HiCubeTransparent size={16} className="text-violet-400" />
          기업 DNA 은하
        </h2>
      </div>

      <div className="flex items-center gap-2">
        {nodes.length === 0 && (
          <button
            onClick={loadDemoData}
            className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-700"
          >
            데모 데이터 로드
          </button>
        )}
        <button
          onClick={toggleLabels}
          className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium ${
            showLabels
              ? 'bg-indigo-600/20 text-indigo-400'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <HiTag size={14} />
          라벨
        </button>
        <button
          onClick={toggleLinks}
          className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium ${
            showLinks
              ? 'bg-indigo-600/20 text-indigo-400'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <HiLink size={14} />
          링크
        </button>
        <button
          onClick={applyForceLayout}
          className="flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
        >
          <HiArrowPath size={14} />
          레이아웃 재배치
        </button>
      </div>
    </div>
  );
}
