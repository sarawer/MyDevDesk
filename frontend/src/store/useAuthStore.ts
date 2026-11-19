import { create } from 'zustand';

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role?: string;
  avatarUrl?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isGuestMode: boolean;
  isLoading: boolean;
  error: string | null;
  setAuth: (token: string | null, user: User) => void;
  logout: () => void;
  enableGuestMode: () => void;
  clearError: () => void;
  setError: (err: string | null) => void;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('mydevdesk_token'),
  isAuthenticated: false,
  isGuestMode: true, // Default to Guest mode for frictionless instant use
  isLoading: false,
  error: null,

  setAuth: (token: string | null, user: User) => {
    if (token) {
      localStorage.setItem('mydevdesk_token', token);
    }
    set({
      token,
      user,
      isAuthenticated: true,
      isGuestMode: false,
      error: null,
    });
  },

  logout: () => {
    localStorage.removeItem('mydevdesk_token');
    set({
      token: null,
      user: null,
      isAuthenticated: false,
      isGuestMode: true,
      error: null,
    });
  },

  enableGuestMode: () => {
    set({
      isGuestMode: true,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
  setError: (err: string | null) => set({ error: err }),

  initAuth: async () => {
    const token = localStorage.getItem('mydevdesk_token');
    if (!token) {
      set({ isGuestMode: true, isAuthenticated: false });
      return;
    }

    set({ isLoading: true });
    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const userData: User = await response.json();
        set({
          user: userData,
          token,
          isAuthenticated: true,
          isGuestMode: false,
          isLoading: false,
        });
      } else {
        localStorage.removeItem('mydevdesk_token');
        set({
          token: null,
          user: null,
          isAuthenticated: false,
          isGuestMode: true,
          isLoading: false,
        });
      }
    } catch {
      set({
        isLoading: false,
        isGuestMode: true,
      });
    }
  },
}));

