import type { PatientStatus } from '@/types';

const styles: Record<PatientStatus, string> = {
  Active: 'bg-green-100 text-green-700',
  Inactive: 'bg-slate-100 text-slate-600',
  Critical: 'bg-red-100 text-red-700',
};

export function Badge({ status }: { status: PatientStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${status === 'Active' ? 'bg-green-500' : status === 'Critical' ? 'bg-red-500' : 'bg-slate-400'}`} />
      {status}
    </span>
  );
}
