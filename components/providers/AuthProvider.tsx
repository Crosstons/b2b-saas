'use client';

import { useEffect } from 'react';
import { onAuthStateChanged } from '@/lib/auth';
import { registerServiceWorker } from '@/lib/serviceWorker';
import { useAppStore } from '@/store';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setAuthLoading } = useAppStore();

  useEffect(() => {
    registerServiceWorker();
    const unsubscribe = onAuthStateChanged((user) => {
      setUser(user);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, [setUser, setAuthLoading]);

  return <>{children}</>;
}
