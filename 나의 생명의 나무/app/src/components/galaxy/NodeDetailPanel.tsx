'use client';

import { useGalaxyStore } from '@/store/galaxyStore';
import { NODE_COLORS, NODE_TYPE_LABELS, LINK_TYPE_LABELS } from '@/types';
import { HiXMark, HiTrash } from 'react-icons/hi2';

export default function NodeDetailPanel() {
  const { nodes, links, selectedNodeId, selectNode, deleteNode } = useGalaxyStore();

  const node = nodes.find((n) => n.id === selectedNodeId);
  if (!node) return null;

  const connectedLinks = links.filter(
    (l) => l.source === node.id || l.target === node.id
  );
  const connectedNodes = connectedLinks.map((l) => {
    const otherId = l.source === node.id ? l.target : l.source;
    const otherNode = nodes.find((n) => n.id === otherId);
    return { link: l, node: otherNode };
  });

  return (
    <div className="flex h-full w-72 flex-col border-l border-slate-800 bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <h3 className="text-sm font-semibold text-white">노드 상세</h3>
        <button
          onClick={() => selectNode(null)}
          className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <HiXMark size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Name + Type */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="h-4 w-4 rounded-full"
              style={{ backgroundColor: NODE_COLORS[node.type] }}
            />
            <h4 className="text-base font-bold text-white">{node.name}</h4>
          </div>
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: NODE_COLORS[node.type] + '20',
              color: NODE_COLORS[node.type],
            }}
          >
            {NODE_TYPE_LABELS[node.type]}
          </span>
        </div>

        {/* Description */}
        {node.description && (
          <div>
            <p className="mb-1 text-xs font-medium text-slate-400">설명</p>
            <p className="text-sm text-slate-300">{node.description}</p>
          </div>
        )}

        {/* Stats */}
        <div className="rounded-lg bg-slate-800 p-3">
          <p className="text-xs text-slate-400">연결 수</p>
          <p className="text-lg font-bold text-white">{connectedLinks.length}</p>
        </div>

        {/* Connected Nodes */}
        <div>
          <p className="mb-2 text-xs font-medium text-slate-400">연결된 노드</p>
          {connectedNodes.length > 0 ? (
            <div className="space-y-2">
              {connectedNodes.map(({ link, node: other }) =>
                other ? (
                  <div
                    key={link.id}
                    className="flex items-center justify-between rounded-lg bg-slate-800 px-3 py-2 cursor-pointer hover:bg-slate-700"
                    onClick={() => selectNode(other.id)}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: NODE_COLORS[other.type] }}
                      />
                      <span className="text-xs text-slate-200">{other.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">
                      {LINK_TYPE_LABELS[link.type]}
                    </span>
                  </div>
                ) : null
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-500">연결된 노드가 없습니다</p>
          )}
        </div>

        {/* Delete */}
        <button
          onClick={() => {
            deleteNode(node.id);
            selectNode(null);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/30 py-2 text-sm text-red-400 hover:bg-red-500/10"
        >
          <HiTrash size={14} />
          노드 삭제
        </button>
      </div>
    </div>
  );
}
