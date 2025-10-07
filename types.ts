export interface Student {
  name: string;
  fatherName: string;
  motherName: string;
  rollNumber: string;
  class: string;
  photoUrl?: string;
}

export interface SubjectResult {
  subject: string;
  maxMarks: number;
  marksObtained: number;
  grade: string;
}

export type ResultStatus = 'Pass' | 'Fail' | 'Topper' | '1st' | '2nd' | '3rd';

export interface FullResult {
  student: Student;
  status: ResultStatus;
  marks: SubjectResult[];
}