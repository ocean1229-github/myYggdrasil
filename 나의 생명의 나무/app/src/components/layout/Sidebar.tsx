'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HiHome,
  HiCalendarDays,
  HiDocumentText,
  HiChartBar,
  HiPlusCircle,
  HiFolderOpen,
  HiChevronLeft,
  HiChevronRight,
} from 'react-icons/hi2';
import { useProjectStore } from '@/store/projectStore';

const NAV_ITEMS = [
  { href: '/dashboard', label: '대시보드', icon: HiHome },
  { href: '/snippets/daily', label: 'Daily 스니펫', icon: HiCalendarDays },
  { href: '/snippets/weekly', label: 'Weekly 스니펫', icon: HiDocumentText },
  { href: '/snippets/monthly', label: 'Monthly 스니펫', icon: HiChartBar },
];

export default function Sidebar() {
  const pathname = usePathname();
  const projects = useProjectStore((s) => s.projects);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`flex h-screen flex-col border-r border-slate-800 bg-slate-900 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              Y
            </div>
            <span className="text-lg font-bold text-white">Yggdrasil</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          {collapsed ? <HiChevronRight size={18} /> : <HiChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-600/20 text-indigo-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={20} className="shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </div>

        {/* Projects Section */}
        <div className="mt-6">
          {!collapsed && (
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              자동화 폴더
            </p>
          )}
          <div className="space-y-1">
            {projects.map((project) => {
              const active = pathname === `/projects/${project.id}`;
              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'bg-indigo-600/20 text-indigo-400'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                  title={collapsed ? project.name : undefined}
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  {!collapsed && (
                    <span className="truncate">{project.name}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* New Automation Button */}
      <div className="border-t border-slate-800 p-3">
        <Link
          href="/dashboard?new=true"
          className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          <HiPlusCircle size={18} />
          {!collapsed && <span>새 자동화 만들기</span>}
        </Link>
      </div>
    </aside>
  );
}
