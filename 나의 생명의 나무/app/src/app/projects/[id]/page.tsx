'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useProjectStore } from '@/store/projectStore';
import { HiFolder, HiCog6Tooth } from 'react-icons/hi2';
import PlanningTab from '@/components/projects/PlanningTab';
import DevelopmentTab from '@/components/projects/DevelopmentTab';
import FeedbackTab from '@/components/projects/FeedbackTab';

const TABS = [
  { key: 'planning', label: '기획' },
  { key: 'development', label: '개발' },
  { key: 'feedback', label: '피드백' },
] as const;

type TabKey = (typeof TABS)[number]['key'];

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const { getProject, setCurrentProject } = useProjectStore();
  const [activeTab, setActiveTab] = useState<TabKey>('planning');

  const project = getProject(id);

  useEffect(() => {
    setCurrentProject(id);
    return () => setCurrentProject(null);
  }, [id, setCurrentProject]);

  if (!project) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-slate-400">프로젝트를 찾을 수 없습니다</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Project Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ backgroundColor: project.color + '20' }}
          >
            <HiFolder size={24} style={{ color: project.color }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{project.name}</h1>
            {project.description && (
              <p className="mt-0.5 text-sm text-slate-400">{project.description}</p>
            )}
          </div>
        </div>
        <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
          <HiCog6Tooth size={20} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-slate-400">전체 진행률</span>
          <span className="text-sm font-medium text-white">{project.progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${project.progress}%`, backgroundColor: project.color }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-800">
        <div className="flex gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-3 text-sm font-medium transition-colors relative ${
                activeTab === tab.key
                  ? 'text-indigo-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'planning' && <PlanningTab projectId={id} />}
        {activeTab === 'development' && <DevelopmentTab projectId={id} />}
        {activeTab === 'feedback' && <FeedbackTab projectId={id} />}
      </div>
    </div>
  );
}
