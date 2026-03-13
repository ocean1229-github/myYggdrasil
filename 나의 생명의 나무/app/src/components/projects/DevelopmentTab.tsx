'use client';

import { useState } from 'react';
import { HiGlobeAlt, HiPlus, HiTrash, HiLink, HiCommandLine, HiPaintBrush } from 'react-icons/hi2';

interface Website {
  id: string;
  name: string;
  url: string;
  description: string;
}

export default function DevelopmentTab({ projectId }: { projectId: string }) {
  const [websites, setWebsites] = useState<Website[]>([]);
  const [showAddUrl, setShowAddUrl] = useState(false);
  const [newSite, setNewSite] = useState({ name: '', url: '', description: '' });

  const handleAddSite = () => {
    if (!newSite.name || !newSite.url) return;
    setWebsites([...websites, { ...newSite, id: Date.now().toString() }]);
    setNewSite({ name: '', url: '', description: '' });
    setShowAddUrl(false);
  };

  return (
    <div className="space-y-6">
      {/* External Integrations */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-white">외부 서비스 연동</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {/* Antigravity */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-cyan-500/10 p-2.5">
                <HiPaintBrush size={22} className="text-cyan-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Antigravity</h4>
                <p className="text-xs text-slate-400">디자인 도구 연동</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs">
                <span className="h-2 w-2 rounded-full bg-slate-500" />
                <span className="text-slate-400">미연결</span>
              </span>
              <button className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800">
                연동 설정
              </button>
            </div>
          </div>

          {/* Claude Code */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-orange-500/10 p-2.5">
                <HiCommandLine size={22} className="text-orange-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Claude Code</h4>
                <p className="text-xs text-slate-400">AI 개발 도구 연동</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs">
                <span className="h-2 w-2 rounded-full bg-slate-500" />
                <span className="text-slate-400">미연결</span>
              </span>
              <button className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800">
                연동 설정
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Websites */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">고객사 웹사이트</h3>
          <button
            onClick={() => setShowAddUrl(true)}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <HiPlus size={16} />
            URL 등록
          </button>
        </div>

        {showAddUrl && (
          <div className="mb-4 rounded-xl border border-slate-700 bg-slate-900 p-5 space-y-3">
            <input
              type="text"
              value={newSite.name}
              onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
              placeholder="사이트 이름"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="url"
              value={newSite.url}
              onChange={(e) => setNewSite({ ...newSite, url: e.target.value })}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="text"
              value={newSite.description}
              onChange={(e) => setNewSite({ ...newSite, description: e.target.value })}
              placeholder="설명 (선택)"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <div className="flex gap-2">
              <button onClick={handleAddSite} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700">
                추가
              </button>
              <button onClick={() => setShowAddUrl(false)} className="rounded-lg px-4 py-2 text-sm text-slate-400 hover:bg-slate-800">
                취소
              </button>
            </div>
          </div>
        )}

        {websites.length > 0 ? (
          <div className="space-y-2">
            {websites.map((site) => (
              <div key={site.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-5 py-3">
                <div className="flex items-center gap-3">
                  <HiGlobeAlt size={18} className="text-slate-400" />
                  <div>
                    <p className="text-sm font-medium text-white">{site.name}</p>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      <HiLink size={12} />
                      {site.url}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => setWebsites(websites.filter((w) => w.id !== site.id))}
                  className="rounded p-1.5 text-slate-600 hover:text-red-400"
                >
                  <HiTrash size={14} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          !showAddUrl && (
            <div className="rounded-xl border border-dashed border-slate-700 py-8 text-center">
              <HiGlobeAlt size={28} className="mx-auto mb-2 text-slate-600" />
              <p className="text-sm text-slate-500">등록된 웹사이트가 없습니다</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
