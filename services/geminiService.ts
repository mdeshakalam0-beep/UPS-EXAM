import { FullResult } from '../types';

// This function simulates fetching data from a backend API or a centralized state
export function fetchResult(
  studentName: string,
  fatherName: string,
  rollNumber: string,
  allResults: FullResult[] // Now accepts the full list of results
): Promise<FullResult | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = allResults.find(
        (r) =>
          r.student.name.toLowerCase() === studentName.toLowerCase().trim() &&
          r.student.fatherName.toLowerCase() === fatherName.toLowerCase().trim() &&
          r.student.rollNumber === rollNumber.trim()
      );
      resolve(result || null);
    }, 500); // Simulate network delay
  });
}