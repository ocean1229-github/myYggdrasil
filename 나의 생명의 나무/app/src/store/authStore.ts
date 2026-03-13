'use client';

import { create } from 'zustand';
import {
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth as getAuth, googleProvider as getGoogleProvider } from '@/lib/firebase';

interface AuthState {
  user: FirebaseUser | null;
  loading: boolean;
  role: 'cpo' | 'pm' | 'member';
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  setUser: (user: FirebaseUser | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  role: 'cpo',
  signInWithGoogle: async () => {
    try {
      await signInWithPopup(getAuth(), getGoogleProvider());
    } catch (error) {
      console.error('Login failed:', error);
    }
  },
  signOut: async () => {
    try {
      await firebaseSignOut(getAuth());
      set({ user: null });
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  },
  setUser: (user) => set({ user, loading: false }),
  setLoading: (loading) => set({ loading }),
}));

export function initAuthListener() {
  const { setUser } = useAuthStore.getState();
  return onAuthStateChanged(getAuth(), (user) => {
    setUser(user);
  });
}
