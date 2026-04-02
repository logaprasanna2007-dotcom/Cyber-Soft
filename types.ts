
export enum UserRole {
  TEACHER = 'TEACHER',
  REPRESENTATIVE = 'REPRESENTATIVE'
}

export interface Student {
  rollNo: string;
  name: string;
}

export interface AttendanceRecord {
  id: string;
  subject: string;
  date: string;
  timestamp: number;
  presentStudents: string[]; // List of roll numbers
  markedBy: string;
}

export interface User {
  username: string;
  role: UserRole;
  displayName: string;
}
