import { FullResult } from './types';

export const SCHOOL_INFO = {
  name: "UTKARSH PUBLIC SCHOOL",
  address: "123 Education Lane, Knowledge City, 456001",
  logoUrl: "/logo-placeholder.svg", // A placeholder, admin should be able to upload
};

export const MOCK_RESULTS: FullResult[] = [
  {
    student: {
      name: 'Rohan Sharma',
      fatherName: 'Anil Sharma',
      motherName: 'Sunita Sharma',
      rollNumber: '101',
      class: '10th A',
    },
    status: '1st',
    marks: [
      { subject: 'English', maxMarks: 100, marksObtained: 95, grade: 'A1' },
      { subject: 'Mathematics', maxMarks: 100, marksObtained: 98, grade: 'A1' },
      { subject: 'Science', maxMarks: 100, marksObtained: 96, grade: 'A1' },
      { subject: 'Social Studies', maxMarks: 100, marksObtained: 92, grade: 'A1' },
      { subject: 'Hindi', maxMarks: 100, marksObtained: 90, grade: 'A1' },
    ],
  },
  {
    student: {
      name: 'Priya Patel',
      fatherName: 'Rajesh Patel',
      motherName: 'Meena Patel',
      rollNumber: '102',
      class: '10th A',
    },
    status: 'Pass',
    marks: [
      { subject: 'English', maxMarks: 100, marksObtained: 85, grade: 'A2' },
      { subject: 'Mathematics', maxMarks: 100, marksObtained: 88, grade: 'A2' },
      { subject: 'Science', maxMarks: 100, marksObtained: 82, grade: 'B1' },
      { subject: 'Social Studies', maxMarks: 100, marksObtained: 89, grade: 'A2' },
      { subject: 'Hindi', maxMarks: 100, marksObtained: 84, grade: 'B1' },
    ],
  },
  {
    student: {
      name: 'Amit Kumar',
      fatherName: 'Suresh Kumar',
      motherName: 'Anita Kumar',
      rollNumber: '103',
      class: '10th A',
    },
    status: 'Fail',
    marks: [
      { subject: 'English', maxMarks: 100, marksObtained: 45, grade: 'D' },
      { subject: 'Mathematics', maxMarks: 100, marksObtained: 30, grade: 'E' },
      { subject: 'Science', maxMarks: 100, marksObtained: 55, grade: 'C' },
      { subject: 'Social Studies', maxMarks: 100, marksObtained: 52, grade: 'C' },
      { subject: 'Hindi', maxMarks: 100, marksObtained: 48, grade: 'D' },
    ],
  },
];