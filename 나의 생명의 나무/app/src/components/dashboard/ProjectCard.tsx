'use client';

import Link from 'next/link';
import { Project } from '@/types';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isOverdue = project.deadline && new Date(project.deadline) < new Date();
  const isSoon =
    project.deadline &&
    !isOverdue &&
    new Date(project.deadline).getTime() - Date.now() < 7 * 24 * 60 * 60 * 1000;

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group cursor-pointer rounded-xl border border-slate-800 bg-slate-900 p-5 transition-all hover:border-slate-700 hover:shadow-lg hover:shadow-indigo-500/5">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span
              className="h-4 w-4 rounded-full shadow-lg"
              style={{ backgroundColor: project.color, boxShadow: `0 0 12px ${project.color}40` }}
            />
            <h3 className="text-base font-semibold text-white group-hover:text-indigo-400 transition-colors">
              {project.name}
            </h3>
          </div>
          {project.deadline && (
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                isOverdue
                  ? 'bg-red-500/10 text-red-400'
                  : isSoon
                  ? 'bg-amber-500/10 text-amber-400'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {format(new Date(project.deadline), 'M/d', { locale: ko })}
            </span>
          )}
        </div>

        {/* Description */}
        {project.description && (
          <p className="mb-4 text-sm text-slate-400 line-clamp-2">{project.description}</p>
        )}

        {/* Progress */}
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-slate-500">진행률</span>
          <span className="text-xs font-medium text-slate-300">{project.progress}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${project.progress}%`,
              backgroundColor: project.color,
            }}
          />
        </div>

        {/* Footer */}
        <p className="mt-4 text-xs text-slate-500">
          {format(new Date(project.updatedAt), 'yyyy.MM.dd 업데이트', { locale: ko })}
        </p>
      </div>
    </Link>
  );
}
