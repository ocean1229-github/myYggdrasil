'use client';

import dynamic from 'next/dynamic';
import { useParams } from 'next/navigation';
import { useGalaxyStore } from '@/store/galaxyStore';
import GalaxyControls from '@/components/galaxy/GalaxyControls';
import NodeDetailPanel from '@/components/galaxy/NodeDetailPanel';
import GalaxyToolbar from '@/components/galaxy/GalaxyToolbar';

const GalaxyCanvas = dynamic(() => import('@/components/galaxy/GalaxyCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-slate-950">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-500 border-t-transparent" />
        <p className="text-sm text-slate-400">3D 은하 로딩 중...</p>
      </div>
    </div>
  ),
});

export default function GalaxyPage() {
  const { id } = useParams<{ id: string }>();
  const selectedNodeId = useGalaxyStore((s) => s.selectedNodeId);

  return (
    <div className="flex h-screen flex-col bg-slate-950">
      <GalaxyToolbar projectId={id} />
      <div className="flex flex-1 overflow-hidden">
        <GalaxyControls />
        <div className="flex-1">
          <GalaxyCanvas />
        </div>
        {selectedNodeId && <NodeDetailPanel />}
      </div>
    </div>
  );
}
