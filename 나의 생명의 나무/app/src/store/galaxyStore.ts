'use client';

import { create } from 'zustand';
import { GalaxyNode, GalaxyLink } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import { runForceLayout } from '@/lib/forceLayout';

interface GalaxyState {
  nodes: GalaxyNode[];
  links: GalaxyLink[];
  selectedNodeId: string | null;
  showLabels: boolean;
  showLinks: boolean;
  addNode: (name: string, type: GalaxyNode['type'], description?: string) => void;
  updateNode: (id: string, data: Partial<GalaxyNode>) => void;
  deleteNode: (id: string) => void;
  addLink: (source: string, target: string, type: GalaxyLink['type'], strength?: number) => void;
  deleteLink: (id: string) => void;
  selectNode: (id: string | null) => void;
  toggleLabels: () => void;
  toggleLinks: () => void;
  applyForceLayout: () => void;
  loadDemoData: () => void;
}

function randomPos(range: number) {
  return (Math.random() - 0.5) * range;
}

export const useGalaxyStore = create<GalaxyState>((set, get) => ({
  nodes: [],
  links: [],
  selectedNodeId: null,
  showLabels: true,
  showLinks: true,
  addNode: (name, type, description = '') => {
    const node: GalaxyNode = {
      id: uuidv4(),
      name,
      type,
      description,
      x: randomPos(20),
      y: randomPos(20),
      z: randomPos(20),
    };
    set((state) => ({ nodes: [...state.nodes, node] }));
    setTimeout(() => get().applyForceLayout(), 0);
  },
  updateNode: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((n) => (n.id === id ? { ...n, ...data } : n)),
    })),
  deleteNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== id),
      links: state.links.filter((l) => l.source !== id && l.target !== id),
      selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
    })),
  addLink: (source, target, type, strength = 1) => {
    const link: GalaxyLink = { id: uuidv4(), source, target, type, strength };
    set((state) => ({ links: [...state.links, link] }));
    setTimeout(() => get().applyForceLayout(), 0);
  },
  deleteLink: (id) =>
    set((state) => ({ links: state.links.filter((l) => l.id !== id) })),
  selectNode: (id) => set({ selectedNodeId: id }),
  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),
  toggleLinks: () => set((state) => ({ showLinks: !state.showLinks })),
  applyForceLayout: () => {
    const { nodes, links } = get();
    if (nodes.length === 0) return;
    const updated = runForceLayout(nodes, links, 50);
    set({ nodes: updated });
  },
  loadDemoData: () => {
    const ceo: GalaxyNode = { id: 'n1', name: 'CEO', type: 'position', description: '최고경영자', x: 0, y: 10, z: 0 };
    const cto: GalaxyNode = { id: 'n2', name: 'CTO', type: 'position', description: '기술총괄', x: -10, y: 5, z: 0 };
    const cpo: GalaxyNode = { id: 'n3', name: 'CPO', type: 'position', description: '제품총괄', x: 10, y: 5, z: 0 };
    const dev: GalaxyNode = { id: 'n4', name: '개발팀', type: 'task', description: '소프트웨어 개발', x: -15, y: 0, z: 5 };
    const design: GalaxyNode = { id: 'n5', name: '디자인팀', type: 'task', description: 'UI/UX 디자인', x: 5, y: 0, z: 5 };
    const pm: GalaxyNode = { id: 'n6', name: 'PM', type: 'position', description: '프로젝트 매니저', x: 15, y: 0, z: -5 };
    const erp: GalaxyNode = { id: 'n7', name: 'ERP 시스템', type: 'system', description: '전사적 자원 관리', x: -5, y: -5, z: -10 };
    const crm: GalaxyNode = { id: 'n8', name: 'CRM', type: 'system', description: '고객 관계 관리', x: 10, y: -5, z: -10 };
    const dataWH: GalaxyNode = { id: 'n9', name: '데이터 웨어하우스', type: 'data', description: '중앙 데이터 저장소', x: 0, y: -10, z: 0 };
    const approval: GalaxyNode = { id: 'n10', name: '결재 프로세스', type: 'process', description: '문서 결재 워크플로우', x: -10, y: -8, z: 8 };
    const onboard: GalaxyNode = { id: 'n11', name: '온보딩', type: 'process', description: '신입 온보딩 프로세스', x: 12, y: -8, z: 8 };
    const analytics: GalaxyNode = { id: 'n12', name: '분석 데이터', type: 'data', description: '비즈니스 분석 데이터', x: 5, y: -12, z: -5 };

    const nodes = [ceo, cto, cpo, dev, design, pm, erp, crm, dataWH, approval, onboard, analytics];

    const links: GalaxyLink[] = [
      { id: 'l1', source: 'n1', target: 'n2', type: 'report', strength: 1 },
      { id: 'l2', source: 'n1', target: 'n3', type: 'report', strength: 1 },
      { id: 'l3', source: 'n2', target: 'n4', type: 'report', strength: 1 },
      { id: 'l4', source: 'n3', target: 'n5', type: 'report', strength: 1 },
      { id: 'l5', source: 'n3', target: 'n6', type: 'report', strength: 1 },
      { id: 'l6', source: 'n4', target: 'n7', type: 'dependency', strength: 0.8 },
      { id: 'l7', source: 'n6', target: 'n8', type: 'collaboration', strength: 0.7 },
      { id: 'l8', source: 'n7', target: 'n9', type: 'dataflow', strength: 1 },
      { id: 'l9', source: 'n8', target: 'n9', type: 'dataflow', strength: 1 },
      { id: 'l10', source: 'n4', target: 'n5', type: 'collaboration', strength: 0.6 },
      { id: 'l11', source: 'n10', target: 'n7', type: 'dependency', strength: 0.5 },
      { id: 'l12', source: 'n6', target: 'n11', type: 'collaboration', strength: 0.5 },
      { id: 'l13', source: 'n9', target: 'n12', type: 'dataflow', strength: 0.9 },
    ];

    const positioned = runForceLayout(nodes, links, 80);
    set({ nodes: positioned, links, selectedNodeId: null });
  },
}));
