'use client';

import { create } from 'zustand';
import { ManifestDocument, QnAMemo } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface ManifestState {
  documents: ManifestDocument[];
  qnaMemos: QnAMemo[];
  addDocument: (
    projectId: string,
    type: ManifestDocument['type'],
    title: string
  ) => ManifestDocument;
  updateDocument: (id: string, data: Partial<ManifestDocument>) => void;
  deleteDocument: (id: string) => void;
  getDocumentsByProject: (projectId: string) => ManifestDocument[];
  addQnA: (projectId: string, question: string) => void;
  updateQnA: (id: string, data: Partial<QnAMemo>) => void;
  deleteQnA: (id: string) => void;
  getQnAByProject: (projectId: string) => QnAMemo[];
}

export const useManifestStore = create<ManifestState>((set, get) => ({
  documents: [],
  qnaMemos: [],
  addDocument: (projectId, type, title) => {
    const doc: ManifestDocument = {
      id: uuidv4(),
      projectId,
      type,
      title,
      coreFields: { problem: '', requiredData: '', dataLocation: '' },
      sections: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((state) => ({ documents: [...state.documents, doc] }));
    return doc;
  },
  updateDocument: (id, data) =>
    set((state) => ({
      documents: state.documents.map((d) =>
        d.id === id ? { ...d, ...data, updatedAt: new Date().toISOString() } : d
      ),
    })),
  deleteDocument: (id) =>
    set((state) => ({ documents: state.documents.filter((d) => d.id !== id) })),
  getDocumentsByProject: (projectId) =>
    get().documents.filter((d) => d.projectId === projectId),
  addQnA: (projectId, question) => {
    const qna: QnAMemo = {
      id: uuidv4(),
      projectId,
      question,
      answer: '',
      importance: 'medium',
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ qnaMemos: [...state.qnaMemos, qna] }));
  },
  updateQnA: (id, data) =>
    set((state) => ({
      qnaMemos: state.qnaMemos.map((q) => (q.id === id ? { ...q, ...data } : q)),
    })),
  deleteQnA: (id) =>
    set((state) => ({ qnaMemos: state.qnaMemos.filter((q) => q.id !== id) })),
  getQnAByProject: (projectId) =>
    get().qnaMemos.filter((q) => q.projectId === projectId),
}));
