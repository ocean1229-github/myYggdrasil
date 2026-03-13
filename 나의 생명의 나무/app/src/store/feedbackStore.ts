'use client';

import { create } from 'zustand';
import { Feedback } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface FeedbackState {
  feedbacks: Feedback[];
  addFeedback: (
    projectId: string,
    title: string,
    content: string,
    type: Feedback['type'],
    tags?: string[]
  ) => void;
  updateFeedback: (id: string, data: Partial<Feedback>) => void;
  deleteFeedback: (id: string) => void;
  getFeedbacksByProject: (projectId: string) => Feedback[];
  searchFeedbacks: (query: string) => Feedback[];
}

export const useFeedbackStore = create<FeedbackState>((set, get) => ({
  feedbacks: [],
  addFeedback: (projectId, title, content, type, tags = []) => {
    const fb: Feedback = {
      id: uuidv4(),
      projectId,
      title,
      content,
      type,
      tags,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((state) => ({ feedbacks: [fb, ...state.feedbacks] }));
  },
  updateFeedback: (id, data) =>
    set((state) => ({
      feedbacks: state.feedbacks.map((f) =>
        f.id === id ? { ...f, ...data, updatedAt: new Date().toISOString() } : f
      ),
    })),
  deleteFeedback: (id) =>
    set((state) => ({ feedbacks: state.feedbacks.filter((f) => f.id !== id) })),
  getFeedbacksByProject: (projectId) =>
    get().feedbacks.filter((f) => f.projectId === projectId),
  searchFeedbacks: (query) => {
    const q = query.toLowerCase();
    return get().feedbacks.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.content.toLowerCase().includes(q) ||
        f.tags.some((t) => t.toLowerCase().includes(q))
    );
  },
}));
