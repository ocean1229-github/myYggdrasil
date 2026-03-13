'use client';

import { useState } from 'react';
import { useGalaxyStore } from '@/store/galaxyStore';
import { GalaxyNode, GalaxyLink, NODE_TYPE_LABELS, LINK_TYPE_LABELS, NODE_COLORS } from '@/types';
import { HiPlus } from 'react-icons/hi2';

export default function GalaxyControls() {
  const { nodes, addNode, addLink } = useGalaxyStore();
  const [tab, setTab] = useState<'node' | 'link'>('node');
  const [nodeName, setNodeName] = useState('');
  const [nodeType, setNodeType] = useState<GalaxyNode['type']>('position');
  const [nodeDesc, setNodeDesc] = useState('');
  const [linkSource, setLinkSource] = useState('');
  const [linkTarget, setLinkTarget] = useState('');
  const [linkType, setLinkType] = useState<GalaxyLink['type']>('report');
  const [linkStrength, setLinkStrength] = useState(1);

  const handleAddNode = () => {
    if (!nodeName.trim()) return;
    addNode(nodeName, nodeType, nodeDesc);
    setNodeName('');
    setNodeDesc('');
  };

  const handleAddLink = () => {
    if (!linkSource || !linkTarget || linkSource === linkTarget) return;
    addLink(linkSource, linkTarget, linkType, linkStrength);
    setLinkSource('');
    setLinkTarget('');
  };

  return (
    <div className="flex h-full w-72 flex-col border-r border-slate-800 bg-slate-900">
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setTab('node')}
          className={`flex-1 py-3 text-xs font-medium ${
            tab === 'node' ? 'border-b-2 border-indigo-500 text-indigo-400' : 'text-slate-400'
          }`}
        >
          노드 추가
        </button>
        <button
          onClick={() => setTab('link')}
          className={`flex-1 py-3 text-xs font-medium ${
            tab === 'link' ? 'border-b-2 border-indigo-500 text-indigo-400' : 'text-slate-400'
          }`}
        >
          링크 추가
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {tab === 'node' ? (
          <>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">이름</label>
              <input
                type="text"
                value={nodeName}
                onChange={(e) => setNodeName(e.target.value)}
                placeholder="노드 이름"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">유형</label>
              <select
                value={nodeType}
                onChange={(e) => setNodeType(e.target.value as GalaxyNode['type'])}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:outline-none"
              >
                {Object.entries(NODE_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">설명</label>
              <textarea
                value={nodeDesc}
                onChange={(e) => setNodeDesc(e.target.value)}
                placeholder="노드 설명"
                rows={3}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <button
              onClick={handleAddNode}
              disabled={!nodeName.trim()}
              className="flex w-full items-center justify-center gap-1 rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <HiPlus size={16} />
              노드 추가
            </button>
          </>
        ) : (
          <>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">시작 노드</label>
              <select
                value={linkSource}
                onChange={(e) => setLinkSource(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:outline-none"
              >
                <option value="">선택...</option>
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>{n.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">대상 노드</label>
              <select
                value={linkTarget}
                onChange={(e) => setLinkTarget(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:outline-none"
              >
                <option value="">선택...</option>
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>{n.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">관계 유형</label>
              <select
                value={linkType}
                onChange={(e) => setLinkType(e.target.value as GalaxyLink['type'])}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:outline-none"
              >
                {Object.entries(LINK_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">
                강도: {linkStrength.toFixed(1)}
              </label>
              <input
                type="range"
                min={0.1}
                max={2}
                step={0.1}
                value={linkStrength}
                onChange={(e) => setLinkStrength(parseFloat(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </div>
            <button
              onClick={handleAddLink}
              disabled={!linkSource || !linkTarget || linkSource === linkTarget}
              className="flex w-full items-center justify-center gap-1 rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <HiPlus size={16} />
              링크 추가
            </button>
          </>
        )}

        {/* Node list */}
        <div className="pt-4 border-t border-slate-800">
          <p className="mb-2 text-xs font-medium text-slate-400">노드 목록 ({nodes.length})</p>
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {nodes.map((n) => (
              <div
                key={n.id}
                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-slate-300 hover:bg-slate-800 cursor-pointer"
                onClick={() => useGalaxyStore.getState().selectNode(n.id)}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: NODE_COLORS[n.type] }}
                />
                <span className="truncate">{n.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
