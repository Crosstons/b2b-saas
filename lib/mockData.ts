import type { Patient, AnalyticsData, ConditionStat } from '@/types';

export const mockPatients: Patient[] = [
  { id: 'P001', name: 'Alice Johnson', age: 45, gender: 'Female', condition: 'Hypertension', status: 'Active', lastVisit: '2026-04-20', doctor: 'Dr. Carter', email: 'alice@example.com', phone: '555-0101', bloodType: 'A+' },
  { id: 'P002', name: 'Bob Williams', age: 62, gender: 'Male', condition: 'Diabetes Type 2', status: 'Active', lastVisit: '2026-04-18', doctor: 'Dr. Patel', email: 'bob@example.com', phone: '555-0102', bloodType: 'O+' },
  { id: 'P003', name: 'Carol Davis', age: 38, gender: 'Female', condition: 'Asthma', status: 'Inactive', lastVisit: '2026-03-15', doctor: 'Dr. Kim', email: 'carol@example.com', phone: '555-0103', bloodType: 'B+' },
  { id: 'P004', name: 'David Martinez', age: 71, gender: 'Male', condition: 'Coronary Artery Disease', status: 'Critical', lastVisit: '2026-04-25', doctor: 'Dr. Carter', email: 'david@example.com', phone: '555-0104', bloodType: 'AB-' },
  { id: 'P005', name: 'Eva Thompson', age: 29, gender: 'Female', condition: 'Migraine', status: 'Active', lastVisit: '2026-04-22', doctor: 'Dr. Patel', email: 'eva@example.com', phone: '555-0105', bloodType: 'A-' },
  { id: 'P006', name: 'Frank Wilson', age: 55, gender: 'Male', condition: 'Arthritis', status: 'Active', lastVisit: '2026-04-10', doctor: 'Dr. Kim', email: 'frank@example.com', phone: '555-0106', bloodType: 'O-' },
  { id: 'P007', name: 'Grace Lee', age: 47, gender: 'Female', condition: 'Hypothyroidism', status: 'Active', lastVisit: '2026-04-19', doctor: 'Dr. Carter', email: 'grace@example.com', phone: '555-0107', bloodType: 'B-' },
  { id: 'P008', name: 'Henry Brown', age: 66, gender: 'Male', condition: 'COPD', status: 'Critical', lastVisit: '2026-04-26', doctor: 'Dr. Patel', email: 'henry@example.com', phone: '555-0108', bloodType: 'A+' },
  { id: 'P009', name: 'Isla Anderson', age: 34, gender: 'Female', condition: 'Anxiety Disorder', status: 'Active', lastVisit: '2026-04-14', doctor: 'Dr. Kim', email: 'isla@example.com', phone: '555-0109', bloodType: 'O+' },
  { id: 'P010', name: 'James Garcia', age: 58, gender: 'Male', condition: 'Hypertension', status: 'Inactive', lastVisit: '2026-03-28', doctor: 'Dr. Carter', email: 'james@example.com', phone: '555-0110', bloodType: 'AB+' },
  { id: 'P011', name: 'Karen White', age: 42, gender: 'Female', condition: 'Osteoporosis', status: 'Active', lastVisit: '2026-04-17', doctor: 'Dr. Patel', email: 'karen@example.com', phone: '555-0111', bloodType: 'B+' },
  { id: 'P012', name: 'Leo Harris', age: 76, gender: 'Male', condition: 'Parkinson\'s Disease', status: 'Critical', lastVisit: '2026-04-24', doctor: 'Dr. Kim', email: 'leo@example.com', phone: '555-0112', bloodType: 'A-' },
  { id: 'P013', name: 'Mia Clark', age: 31, gender: 'Female', condition: 'Celiac Disease', status: 'Active', lastVisit: '2026-04-11', doctor: 'Dr. Carter', email: 'mia@example.com', phone: '555-0113', bloodType: 'O+' },
  { id: 'P014', name: 'Noah Lewis', age: 53, gender: 'Male', condition: 'Diabetes Type 1', status: 'Active', lastVisit: '2026-04-21', doctor: 'Dr. Patel', email: 'noah@example.com', phone: '555-0114', bloodType: 'B-' },
  { id: 'P015', name: 'Olivia Robinson', age: 44, gender: 'Female', condition: 'Fibromyalgia', status: 'Active', lastVisit: '2026-04-16', doctor: 'Dr. Kim', email: 'olivia@example.com', phone: '555-0115', bloodType: 'AB+' },
  { id: 'P016', name: 'Paul Walker', age: 60, gender: 'Male', condition: 'Atrial Fibrillation', status: 'Critical', lastVisit: '2026-04-27', doctor: 'Dr. Carter', email: 'paul@example.com', phone: '555-0116', bloodType: 'O-' },
  { id: 'P017', name: 'Quinn Hall', age: 27, gender: 'Female', condition: 'Endometriosis', status: 'Active', lastVisit: '2026-04-09', doctor: 'Dr. Patel', email: 'quinn@example.com', phone: '555-0117', bloodType: 'A+' },
  { id: 'P018', name: 'Ryan Young', age: 49, gender: 'Male', condition: 'Gout', status: 'Inactive', lastVisit: '2026-03-20', doctor: 'Dr. Kim', email: 'ryan@example.com', phone: '555-0118', bloodType: 'B+' },
  { id: 'P019', name: 'Sophia King', age: 36, gender: 'Female', condition: 'Lupus', status: 'Active', lastVisit: '2026-04-23', doctor: 'Dr. Carter', email: 'sophia@example.com', phone: '555-0119', bloodType: 'A-' },
  { id: 'P020', name: 'Tyler Scott', age: 68, gender: 'Male', condition: 'Prostate Cancer', status: 'Critical', lastVisit: '2026-04-25', doctor: 'Dr. Patel', email: 'tyler@example.com', phone: '555-0120', bloodType: 'O+' },
  { id: 'P021', name: 'Uma Turner', age: 41, gender: 'Female', condition: 'Multiple Sclerosis', status: 'Active', lastVisit: '2026-04-13', doctor: 'Dr. Kim', email: 'uma@example.com', phone: '555-0121', bloodType: 'AB-' },
  { id: 'P022', name: 'Victor Adams', age: 57, gender: 'Male', condition: 'Chronic Kidney Disease', status: 'Active', lastVisit: '2026-04-15', doctor: 'Dr. Carter', email: 'victor@example.com', phone: '555-0122', bloodType: 'B+' },
  { id: 'P023', name: 'Wendy Baker', age: 33, gender: 'Female', condition: 'Psoriasis', status: 'Inactive', lastVisit: '2026-03-10', doctor: 'Dr. Patel', email: 'wendy@example.com', phone: '555-0123', bloodType: 'O-' },
  { id: 'P024', name: 'Xander Nelson', age: 72, gender: 'Male', condition: 'Alzheimer\'s Disease', status: 'Critical', lastVisit: '2026-04-26', doctor: 'Dr. Kim', email: 'xander@example.com', phone: '555-0124', bloodType: 'A+' },
  { id: 'P025', name: 'Yara Carter', age: 39, gender: 'Female', condition: 'Irritable Bowel Syndrome', status: 'Active', lastVisit: '2026-04-12', doctor: 'Dr. Carter', email: 'yara@example.com', phone: '555-0125', bloodType: 'B-' },
  { id: 'P026', name: 'Zach Mitchell', age: 51, gender: 'Male', condition: 'Sleep Apnea', status: 'Active', lastVisit: '2026-04-08', doctor: 'Dr. Patel', email: 'zach@example.com', phone: '555-0126', bloodType: 'AB+' },
  { id: 'P027', name: 'Amy Perez', age: 64, gender: 'Female', condition: 'Breast Cancer', status: 'Critical', lastVisit: '2026-04-24', doctor: 'Dr. Kim', email: 'amy@example.com', phone: '555-0127', bloodType: 'O+' },
  { id: 'P028', name: 'Brian Roberts', age: 46, gender: 'Male', condition: 'Hypertension', status: 'Active', lastVisit: '2026-04-20', doctor: 'Dr. Carter', email: 'brian@example.com', phone: '555-0128', bloodType: 'A+' },
  { id: 'P029', name: 'Clara Evans', age: 30, gender: 'Female', condition: 'Polycystic Ovary Syndrome', status: 'Active', lastVisit: '2026-04-18', doctor: 'Dr. Patel', email: 'clara@example.com', phone: '555-0129', bloodType: 'B+' },
  { id: 'P030', name: 'Derek Collins', age: 78, gender: 'Male', condition: 'Heart Failure', status: 'Critical', lastVisit: '2026-04-27', doctor: 'Dr. Kim', email: 'derek@example.com', phone: '555-0130', bloodType: 'O-' },
];

export const analyticsData: AnalyticsData[] = [
  { month: 'Nov', admissions: 42, discharges: 38, criticalCases: 5 },
  { month: 'Dec', admissions: 48, discharges: 44, criticalCases: 7 },
  { month: 'Jan', admissions: 55, discharges: 50, criticalCases: 8 },
  { month: 'Feb', admissions: 51, discharges: 48, criticalCases: 6 },
  { month: 'Mar', admissions: 63, discharges: 58, criticalCases: 9 },
  { month: 'Apr', admissions: 70, discharges: 65, criticalCases: 11 },
];

export const conditionStats: ConditionStat[] = [
  { condition: 'Hypertension', count: 3 },
  { condition: 'Diabetes', count: 2 },
  { condition: 'Cancer', count: 3 },
  { condition: 'Heart Disease', count: 3 },
  { condition: 'Neurological', count: 3 },
  { condition: 'Other', count: 16 },
];
