'use client';

import { create } from 'zustand';
import { Snippet } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface SnippetState {
  snippets: Snippet[];
  addSnippet: (
    type: Snippet['type'],
    content: Record<string, string>,
    date: string
  ) => void;
  updateSnippet: (id: string, content: Record<string, string>) => void;
  deleteSnippet: (id: string) => void;
  getSnippetsByType: (type: Snippet['type']) => Snippet[];
  getSnippetByDate: (type: Snippet['type'], date: string) => Snippet | undefined;
}

export const useSnippetStore = create<SnippetState>((set, get) => ({
  snippets: [],
  addSnippet: (type, content, date) => {
    const snippet: Snippet = {
      id: uuidv4(),
      type,
      content,
      date,
      authorId: 'current-user',
      authorName: 'User',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((state) => ({ snippets: [snippet, ...state.snippets] }));
  },
  updateSnippet: (id, content) =>
    set((state) => ({
      snippets: state.snippets.map((s) =>
        s.id === id ? { ...s, content, updatedAt: new Date().toISOString() } : s
      ),
    })),
  deleteSnippet: (id) =>
    set((state) => ({ snippets: state.snippets.filter((s) => s.id !== id) })),
  getSnippetsByType: (type) => get().snippets.filter((s) => s.type === type),
  getSnippetByDate: (type, date) =>
    get().snippets.find((s) => s.type === type && s.date === date),
}));
