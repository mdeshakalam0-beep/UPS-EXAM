import React from 'react';

interface ResultFormProps {
  criteria: { studentName: string; fatherName: string; rollNumber: string };
  setCriteria: (criteria: { studentName: string; fatherName: string; rollNumber: string }) => void;
  onSearch: () => void;
  isLoading: boolean;
  error: string | null;
}

const ResultForm: React.FC<ResultFormProps> = ({ criteria, setCriteria, onSearch, isLoading, error }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCriteria({ ...criteria, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-brand-indigo text-center mb-1">Find Your Result</h2>
      <p className="text-center text-gray-500 mb-6">Enter your details below to view your marksheet.</p>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="studentName" className="block text-sm font-medium text-gray-700">Student Name</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={criteria.studentName}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Rohan Sharma"
          />
        </div>
        <div>
          <label htmlFor="fatherName" className="block text-sm font-medium text-gray-700">Father's Name</label>
          <input
            type="text"
            id="fatherName"
            name="fatherName"
            value={criteria.fatherName}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Anil Sharma"
          />
        </div>
        <div>
          <label htmlFor="rollNumber" className="block text-sm font-medium text-gray-700">Roll Number</label>
          <input
            type="text"
            id="rollNumber"
            name="rollNumber"
            value={criteria.rollNumber}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., 101"
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-indigo hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Searching...' : 'Find Result'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ResultForm;
