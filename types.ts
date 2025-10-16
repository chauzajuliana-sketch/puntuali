export type DayOfWeek = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes';

export interface ClassSession {
  day: DayOfWeek;
  startTime: string; 
  endTime: string; 
  location: string;
}

export interface Subject {
  id: number;
  name: string;
  professor: string;
  description: string;
  color: string;
  schedule: ClassSession[];
}

export interface Announcement {
  id: number;
  subjectId: number;
  subjectName: string;
  title: string;
  content: string;
  date: string;
}