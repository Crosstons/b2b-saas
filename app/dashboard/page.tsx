'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Header } from '@/components/layout/Header';
import { mockPatients } from '@/lib/mockData';
import { sendNotification, requestNotificationPermission } from '@/lib/serviceWorker';

const stats = [
  {
    title: 'Total Patients',
    value: 30,
    trend: '6% vs last month',
    trendUp: true,
    color: 'bg-blue-100 text-blue-600',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Active Cases',
    value: 19,
    trend: '3% vs last month',
    trendUp: true,
    color: 'bg-green-100 text-green-600',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Critical Patients',
    value: 7,
    trend: '2% vs last month',
    trendUp: false,
    color: 'bg-red-100 text-red-600',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  },
  {
    title: 'Appointments Today',
    value: 12,
    trend: 'On schedule',
    trendUp: true,
    color: 'bg-purple-100 text-purple-600',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const recentPatients = mockPatients.slice(0, 6);

export default function DashboardPage() {
  const { user, addNotification } = useAppStore();
  const displayName = user?.displayName ?? user?.email?.split('@')[0] ?? 'Doctor';

  useEffect(() => {
    const timer = setTimeout(async () => {
      const title = 'Patient Review Reminder';
      const body = 'You have 3 pending patient reviews scheduled for today.';
      addNotification({ title, body });
      const granted = await requestNotificationPermission();
      if (granted) {
        sendNotification(title, body);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [addNotification]);

  return (
    <div className="flex flex-col gap-6">
      <Header title="Dashboard" />

      {/* Greeting */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Good {getTimeOfDay()}, {displayName}
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Here&apos;s what&apos;s happening across your patients today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.title} {...s} />
        ))}
      </div>

      {/* Recent patients */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Recent Patients</h3>
            <a href="/patients" className="text-xs font-medium text-blue-600 hover:underline">
              View all
            </a>
          </div>
        </CardHeader>
        <CardBody className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">Condition</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">Doctor</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">Last Visit</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentPatients.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                        {p.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.id} · {p.age}y · {p.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-slate-600">{p.condition}</td>
                  <td className="px-6 py-3 text-slate-600">{p.doctor}</td>
                  <td className="px-6 py-3 text-slate-500">{p.lastVisit}</td>
                  <td className="px-6 py-3"><Badge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </div>
  );
}

function getTimeOfDay() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
