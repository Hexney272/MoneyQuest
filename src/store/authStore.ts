import { create } from 'zustand';

interface User {
  name: string;
  email: string;
  isPremium: boolean;
  language: 'hu' | 'en';
  avatar?: string;
  uid?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  hasSeenOnboarding: boolean;
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setHasSeenOnboarding: (value: boolean) => void;
  setLanguage: (language: 'hu' | 'en') => void;
  setPremium: (isPremium: boolean) => void;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  hasSeenOnboarding: false,
  user: null,
  isLoading: false,

  login: async (email: string, _password: string) => {
    set({ isLoading: true });
    try {
      // Firebase auth will be integrated here
      set({
        isAuthenticated: true,
        user: {
          name: email.split('@')[0],
          email,
          isPremium: false,
          language: 'hu',
        },
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (name: string, email: string, _password: string) => {
    set({ isLoading: true });
    try {
      // Firebase auth will be integrated here
      set({
        isAuthenticated: true,
        user: {
          name,
          email,
          isPremium: false,
          language: 'hu',
        },
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: () => {
    set({
      isAuthenticated: false,
      user: null,
    });
  },

  setHasSeenOnboarding: (value: boolean) => {
    set({ hasSeenOnboarding: value });
  },

  setLanguage: (language: 'hu' | 'en') => {
    set((state) => ({
      user: state.user ? { ...state.user, language } : null,
    }));
  },

  setPremium: (isPremium: boolean) => {
    set((state) => ({
      user: state.user ? { ...state.user, isPremium } : null,
    }));
  },

  updateUser: (updates: Partial<User>) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },
}));
