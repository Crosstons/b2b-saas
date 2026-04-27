export type ViewMode = 'grid' | 'list';

export type PatientStatus = 'Active' | 'Inactive' | 'Critical';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  condition: string;
  status: PatientStatus;
  lastVisit: string;
  doctor: string;
  email: string;
  phone: string;
  bloodType: string;
}

export interface AnalyticsData {
  month: string;
  admissions: number;
  discharges: number;
  criticalCases: number;
}

export interface ConditionStat {
  condition: string;
  count: number;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  read: boolean;
  timestamp: number;
}
