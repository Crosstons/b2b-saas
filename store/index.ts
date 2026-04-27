import { create } from 'zustand';
import type { User } from 'firebase/auth';
import type { ViewMode, AppNotification } from '@/types';

interface AuthSlice {
  user: User | null;
  authLoading: boolean;
  setUser: (user: User | null) => void;
  setAuthLoading: (loading: boolean) => void;
}

interface PatientsSlice {
  viewMode: ViewMode;
  searchQuery: string;
  setViewMode: (mode: ViewMode) => void;
  setSearchQuery: (query: string) => void;
}

interface NotificationsSlice {
  notifications: AppNotification[];
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markAllRead: () => void;
  unreadCount: () => number;
}

type AppStore = AuthSlice & PatientsSlice & NotificationsSlice;

export const useAppStore = create<AppStore>((set, get) => ({
  // Auth
  user: null,
  authLoading: true,
  setUser: (user) => set({ user }),
  setAuthLoading: (authLoading) => set({ authLoading }),

  // Patients
  viewMode: 'grid',
  searchQuery: '',
  setViewMode: (viewMode) => set({ viewMode }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  // Notifications
  notifications: [],
  addNotification: ({ title, body }) =>
    set((state) => ({
      notifications: [
        { id: crypto.randomUUID(), title, body, read: false, timestamp: Date.now() },
        ...state.notifications,
      ],
    })),
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
  unreadCount: () => get().notifications.filter((n) => !n.read).length,
}));
