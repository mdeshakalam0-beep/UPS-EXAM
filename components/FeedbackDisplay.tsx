import React, { useState } from 'react';
import { FullResult } from '../types';
import Marksheet from './Loader';
import TopperIcon from './icons/SparklesIcon';

interface ResultDisplayProps {
  result: FullResult;
  onGoBack: () => void;
  schoolLogo: string | null;
  schoolAddress: string;
}

const statusStyles = {
  Pass: 'bg-green-100 text-green-800 border-green-300',
  Topper: 'bg-yellow-100 text-yellow-800 border-yellow-400',
  Fail: 'bg-red-100 text-red-800 border-red-300',
  '1st': 'bg-blue-100 text-blue-800 border-blue-400',
  '2nd': 'bg-indigo-100 text-indigo-800 border-indigo-400',
  '3rd': 'bg-purple-100 text-purple-800 border-purple-400',
};

const statusDisplayMap = {
  Pass: 'Pass',
  Topper: 'School Topper',
  Fail: 'Fail',
  '1st': '1st Place',
  '2nd': '2nd Place',
  '3rd': '3rd Place',
};


const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onGoBack, schoolLogo, schoolAddress }) => {
  const [showMarksheet, setShowMarksheet] = useState(false);
  const { student, status } = result;

  const getStatusComponent = () => (
    <div className={`px-4 py-2 rounded-full text-sm font-semibold border ${statusStyles[status] || 'bg-gray-100 text-gray-800 border-gray-300'}`}>
      {status === 'Topper' && <TopperIcon className="inline-block w-5 h-5 mr-1 mb-0.5" />}
      {statusDisplayMap[status] || status}
    </div>
  );

  return (
    <>
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg border border-gray-200 animate-fade-in">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-brand-indigo">{student.name}</h2>
          <p className="text-gray-500">Roll Number: {student.rollNumber}</p>
        </div>
        <div className="flex justify-center my-6">
          {getStatusComponent()}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setShowMarksheet(true)}
            className="w-full flex-1 justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-indigo hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            View Full Marksheet
          </button>
          <button
            onClick={onGoBack}
            className="w-full flex-1 justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Search Again
          </button>
        </div>
      </div>
      
      {showMarksheet && (
        <Marksheet result={result} onClose={() => setShowMarksheet(false)} schoolLogo={schoolLogo} schoolAddress={schoolAddress} />
      )}
    </>
  );
};

export default ResultDisplay;