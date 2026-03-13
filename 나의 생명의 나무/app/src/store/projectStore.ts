'use client';

import { create } from 'zustand';
import { Project, PROJECT_COLORS } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  addProject: (name: string, color: string, description?: string, deadline?: string) => Project;
  updateProject: (id: string, data: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setCurrentProject: (id: string | null) => void;
  getProject: (id: string) => Project | undefined;
}

const DEMO_PROJECTS: Project[] = [
  {
    id: 'demo-1',
    name: 'A사 ERP 자동화',
    color: PROJECT_COLORS[0],
    description: 'A사의 ERP 시스템 자동화 프로젝트',
    progress: 65,
    deadline: '2026-04-15',
    createdAt: '2026-03-01T00:00:00Z',
    updatedAt: '2026-03-13T00:00:00Z',
    ownerId: 'demo',
    members: [],
  },
  {
    id: 'demo-2',
    name: 'B사 데이터 파이프라인',
    color: PROJECT_COLORS[2],
    description: 'B사 데이터 수집 및 분석 자동화',
    progress: 30,
    deadline: '2026-05-01',
    createdAt: '2026-03-05T00:00:00Z',
    updatedAt: '2026-03-12T00:00:00Z',
    ownerId: 'demo',
    members: [],
  },
  {
    id: 'demo-3',
    name: 'C사 고객 응대 챗봇',
    color: PROJECT_COLORS[4],
    description: 'C사 CS 자동화 챗봇 구축',
    progress: 90,
    deadline: '2026-03-20',
    createdAt: '2026-02-15T00:00:00Z',
    updatedAt: '2026-03-13T00:00:00Z',
    ownerId: 'demo',
    members: [],
  },
];

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: DEMO_PROJECTS,
  currentProject: null,
  addProject: (name, color, description = '', deadline = '') => {
    const newProject: Project = {
      id: uuidv4(),
      name,
      color,
      description,
      progress: 0,
      deadline,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ownerId: 'current-user',
      members: [],
    };
    set((state) => ({ projects: [newProject, ...state.projects] }));
    return newProject;
  },
  updateProject: (id, data) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
      ),
      currentProject:
        state.currentProject?.id === id
          ? { ...state.currentProject, ...data, updatedAt: new Date().toISOString() }
          : state.currentProject,
    })),
  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
      currentProject: state.currentProject?.id === id ? null : state.currentProject,
    })),
  setCurrentProject: (id) =>
    set((state) => ({
      currentProject: id ? state.projects.find((p) => p.id === id) || null : null,
    })),
  getProject: (id) => get().projects.find((p) => p.id === id),
}));
