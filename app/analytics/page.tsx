'use client';

import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { Header } from '@/components/layout/Header';
import { analyticsData, conditionStats } from '@/lib/mockData';

const kpis = [
  {
    title: 'Avg. Length of Stay',
    value: '4.2 days',
    trend: '0.3 days vs last month',
    trendUp: false,
    color: 'bg-blue-100 text-blue-600',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Recovery Rate',
    value: '87%',
    trend: '4% vs last month',
    trendUp: true,
    color: 'bg-green-100 text-green-600',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Total Admissions (6m)',
    value: '329',
    trend: '11% vs prior period',
    trendUp: true,
    color: 'bg-purple-100 text-purple-600',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <Header title="Analytics" />

      <div>
        <h2 className="text-xl font-semibold text-slate-900">Performance Overview</h2>
        <p className="mt-0.5 text-sm text-slate-500">Last 6 months of patient data and health outcomes.</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {kpis.map((k) => (
          <StatCard key={k.title} {...k} />
        ))}
      </div>

      {/* Line chart */}
      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-slate-900">Monthly Admissions vs Discharges</h3>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={analyticsData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
                labelStyle={{ color: '#0f172a', fontWeight: 600, fontSize: 13 }}
              />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
              <Line type="monotone" dataKey="admissions" stroke="#2563eb" strokeWidth={2} dot={{ r: 4, fill: '#2563eb' }} name="Admissions" />
              <Line type="monotone" dataKey="discharges" stroke="#16a34a" strokeWidth={2} dot={{ r: 4, fill: '#16a34a' }} name="Discharges" />
              <Line type="monotone" dataKey="criticalCases" stroke="#dc2626" strokeWidth={2} strokeDasharray="4 2" dot={{ r: 4, fill: '#dc2626' }} name="Critical Cases" />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      {/* Bar chart */}
      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-slate-900">Patients by Condition</h3>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={conditionStats} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="condition" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
              />
              <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} name="Patients" />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>
    </div>
  );
}
