import React from 'react';
import { SCHOOL_INFO } from '../constants';
import SchoolIcon from './icons/CodeIcon';

interface HeaderProps {
  schoolLogo: string | null;
  schoolAddress: string;
}

const Header: React.FC<HeaderProps> = ({ schoolLogo, schoolAddress }) => {
  return (
    <header className="bg-white shadow-md py-4 no-print">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center text-center">
        <div className="flex items-center space-x-3">
           {schoolLogo ? (
            <img src={schoolLogo} alt="School Logo" className="w-12 h-12 object-contain" />
          ) : (
            <SchoolIcon className="w-12 h-12 text-brand-indigo" />
          )}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-brand-indigo tracking-wide font-sans uppercase">
              {SCHOOL_INFO.name}
            </h1>
            <p className="text-xs md:text-sm text-gray-500 uppercase tracking-widest">
              {schoolAddress}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;