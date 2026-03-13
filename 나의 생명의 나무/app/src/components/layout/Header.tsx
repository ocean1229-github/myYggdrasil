'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { HiMagnifyingGlass, HiArrowRightOnRectangle } from 'react-icons/hi2';

export default function Header() {
  const { user, signOut } = useAuthStore();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900 px-6">
      {/* Search */}
      <div className="relative max-w-md flex-1">
        <HiMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          placeholder="검색..."
          className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      {/* User Menu */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-slate-800"
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="avatar"
              className="h-8 w-8 rounded-full"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              {user?.displayName?.[0] || 'U'}
            </div>
          )}
          <span className="text-sm text-slate-200">{user?.displayName || 'User'}</span>
        </button>

        {showMenu && (
          <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-slate-700 bg-slate-800 py-1 shadow-xl">
            <div className="border-b border-slate-700 px-4 py-3">
              <p className="text-sm font-medium text-white">{user?.displayName}</p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
            <button
              onClick={signOut}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-slate-700"
            >
              <HiArrowRightOnRectangle size={16} />
              로그아웃
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
