export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: 'cpo' | 'pm' | 'member';
}

export interface Project {
  id: string;
  name: string;
  color: string;
  description: string;
  progress: number;
  deadline: string;
  localFolderPath?: string;
  createdAt: string;
  updatedAt: string;
  ownerId: string;
  members: string[];
}

export interface Snippet {
  id: string;
  type: 'daily' | 'weekly' | 'monthly';
  content: Record<string, string>;
  date: string;
  projectId?: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
}

export interface ManifestDocument {
  id: string;
  projectId: string;
  type: 'prd' | 'workflow' | 'dev-spec' | 'data-structure' | 'qna';
  title: string;
  coreFields: {
    problem: string;
    requiredData: string;
    dataLocation: string;
  };
  sections: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface QnAMemo {
  id: string;
  projectId: string;
  question: string;
  answer: string;
  importance: 'high' | 'medium' | 'low';
  createdAt: string;
}

export interface Feedback {
  id: string;
  projectId: string;
  title: string;
  content: string;
  type: 'feedback' | 'learning';
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface GalaxyNode {
  id: string;
  name: string;
  type: 'position' | 'task' | 'data' | 'system' | 'process';
  description: string;
  x: number;
  y: number;
  z: number;
}

export interface GalaxyLink {
  id: string;
  source: string;
  target: string;
  type: 'report' | 'dataflow' | 'collaboration' | 'dependency';
  strength: number;
}

export interface ExternalService {
  id: string;
  name: string;
  type: 'antigravity' | 'claude-code' | 'other';
  url: string;
  status: 'connected' | 'disconnected';
}

export interface CustomerWebsite {
  id: string;
  projectId: string;
  name: string;
  url: string;
  description: string;
}

export const NODE_COLORS: Record<GalaxyNode['type'], string> = {
  position: '#3B82F6',
  task: '#10B981',
  data: '#8B5CF6',
  system: '#F59E0B',
  process: '#EC4899',
};

export const NODE_TYPE_LABELS: Record<GalaxyNode['type'], string> = {
  position: '직책',
  task: '업무',
  data: '데이터',
  system: '시스템',
  process: '프로세스',
};

export const LINK_COLORS: Record<GalaxyLink['type'], string> = {
  report: '#3B82F6',
  dataflow: '#10B981',
  collaboration: '#EAB308',
  dependency: '#EF4444',
};

export const LINK_TYPE_LABELS: Record<GalaxyLink['type'], string> = {
  report: '보고',
  dataflow: '데이터흐름',
  collaboration: '협업',
  dependency: '의존',
};

export const PROJECT_COLORS = [
  '#3B82F6', '#10B981', '#8B5CF6', '#F59E0B',
  '#EC4899', '#EF4444', '#06B6D4', '#84CC16',
  '#F97316', '#6366F1',
];
