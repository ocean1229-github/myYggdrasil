'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useProjectStore } from '@/store/projectStore';
import { useSnippetStore } from '@/store/snippetStore';
import StatsCards from '@/components/dashboard/StatsCards';
import ProjectCard from '@/components/dashboard/ProjectCard';
import CreateProjectModal from '@/components/dashboard/CreateProjectModal';
import { HiPlusCircle, HiArrowsUpDown } from 'react-icons/hi2';

type SortKey = 'updatedAt' | 'deadline' | 'name';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const projects = useProjectStore((s) => s.projects);
  const snippets = useSnippetStore((s) => s.snippets);
  const searchParams = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('updatedAt');

  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      setShowModal(true);
    }
  }, [searchParams]);

  const inProgress = projects.filter((p) => p.progress > 0 && p.progress < 100).length;
  const completed = projects.filter((p) => p.progress === 100).length;

  const sorted = [...projects].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'deadline') return (a.deadline || '').localeCompare(b.deadline || '');
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          안녕하세요, {user?.displayName || '사용자'}님
        </h1>
        <p className="mt-1 text-sm text-slate-400">오늘의 프로젝트 현황을 확인하세요</p>
      </div>

      {/* Stats */}
      <StatsCards
        totalProjects={projects.length}
        inProgress={inProgress}
        completed={completed}
        weeklySnippets={snippets.filter((s) => s.type === 'weekly').length}
      />

      {/* Projects Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">프로젝트</h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5">
            <HiArrowsUpDown size={14} className="text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="bg-transparent text-sm text-slate-300 focus:outline-none"
            >
              <option value="updatedAt">최근 수정순</option>
              <option value="deadline">마감일순</option>
              <option value="name">이름순</option>
            </select>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <HiPlusCircle size={18} />
            새 자동화
          </button>
        </div>
      </div>

      {/* Project Grid */}
      {sorted.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 py-16">
          <div className="mb-4 rounded-full bg-slate-800 p-4">
            <HiPlusCircle size={32} className="text-slate-500" />
          </div>
          <p className="text-lg font-medium text-slate-300">아직 프로젝트가 없습니다</p>
          <p className="mt-1 text-sm text-slate-500">새 자동화 프로젝트를 만들어보세요</p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-4 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            첫 프로젝트 만들기
          </button>
        </div>
      )}

      <CreateProjectModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
