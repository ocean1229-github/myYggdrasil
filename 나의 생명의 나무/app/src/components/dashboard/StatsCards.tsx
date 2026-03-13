'use client';

import { HiFolderOpen, HiPlayCircle, HiCheckCircle, HiDocumentText } from 'react-icons/hi2';

interface StatsCardsProps {
  totalProjects: number;
  inProgress: number;
  completed: number;
  weeklySnippets: number;
}

const stats = [
  { key: 'total', label: '전체 프로젝트', icon: HiFolderOpen, color: 'bg-blue-500/10 text-blue-400' },
  { key: 'progress', label: '진행 중', icon: HiPlayCircle, color: 'bg-amber-500/10 text-amber-400' },
  { key: 'done', label: '완료', icon: HiCheckCircle, color: 'bg-emerald-500/10 text-emerald-400' },
  { key: 'snippets', label: '이번 주 스니펫', icon: HiDocumentText, color: 'bg-violet-500/10 text-violet-400' },
];

export default function StatsCards({ totalProjects, inProgress, completed, weeklySnippets }: StatsCardsProps) {
  const values = [totalProjects, inProgress, completed, weeklySnippets];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.key}
          className="rounded-xl border border-slate-800 bg-slate-900 p-5"
        >
          <div className={`mb-3 inline-flex rounded-lg p-2.5 ${stat.color}`}>
            <stat.icon size={22} />
          </div>
          <p className="text-2xl font-bold text-white">{values[i]}</p>
          <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
