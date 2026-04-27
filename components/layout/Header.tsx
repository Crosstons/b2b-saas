'use client';

import { useAppStore } from '@/store';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { notifications, markAllRead, unreadCount } = useAppStore();
  const count = unreadCount();

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <h1 className="text-lg font-semibold text-slate-900">{title}</h1>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            onClick={markAllRead}
            title="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </button>

          {notifications.length > 0 && (
            <div className="absolute right-0 top-11 z-50 hidden w-72 rounded-xl border border-slate-200 bg-white shadow-lg group-focus-within:block">
              {notifications.slice(0, 5).map((n) => (
                <div key={n.id} className={`border-b border-slate-50 px-4 py-3 last:border-0 ${n.read ? 'opacity-60' : ''}`}>
                  <p className="text-sm font-medium text-slate-900">{n.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{n.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-slate-200" />
        <span className="text-sm text-slate-500">
          {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>
      </div>
    </header>
  );
}
