import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import ResultForm from './components/CodeEditor';
import ResultDisplay from './components/FeedbackDisplay';
import AdminPanel from './components/AdminPanel';
import AdminLoginModal from './components/AdminLoginModal';
import { fetchResult } from './services/geminiService';
import { FullResult } from './types';
import { MOCK_RESULTS, SCHOOL_INFO } from './constants';

const getInitialLogo = (): string | null => {
  try {
    return localStorage.getItem('schoolLogo');
  } catch (error) {
    console.error("Could not read logo from localStorage", error);
    return null;
  }
};

const getInitialAddress = (): string => {
  try {
    const savedAddress = localStorage.getItem('schoolAddress');
    return savedAddress || SCHOOL_INFO.address;
  } catch (error) {
    console.error("Could not read address from localStorage", error);
    return SCHOOL_INFO.address;
  }
};


const App: React.FC = () => {
  const [results, setResults] = useState<FullResult[]>(() => {
     try {
      const savedResults = localStorage.getItem('schoolResults');
      if (savedResults) {
        return JSON.parse(savedResults);
      }
    } catch (error) {
      console.error("Could not parse results from localStorage", error);
    }
    return MOCK_RESULTS;
  });
  const [schoolLogo, setSchoolLogo] = useState<string | null>(getInitialLogo);
  const [schoolAddress, setSchoolAddress] = useState<string>(getInitialAddress);
  const [searchCriteria, setSearchCriteria] = useState({
    studentName: '',
    fatherName: '',
    rollNumber: '',
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [foundResult, setFoundResult] = useState<FullResult | null>(null);
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [showAdminLogin, setShowAdminLogin] = useState<boolean>(false);
  const [adminLoginError, setAdminLoginError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('schoolResults', JSON.stringify(results));
    } catch (error) {
      console.error("Could not save results to localStorage", error);
    }
  }, [results]);
  
  useEffect(() => {
    try {
      localStorage.setItem('schoolAddress', schoolAddress);
    } catch (error) {
      console.error("Could not save address to localStorage", error);
    }
  }, [schoolAddress]);

  const handleLogoUpload = (logoDataUrl: string) => {
    try {
      localStorage.setItem('schoolLogo', logoDataUrl);
      setSchoolLogo(logoDataUrl);
    } catch (error) {
      console.error("Could not save logo to localStorage", error);
      setError("Failed to save the new logo. It might be too large.");
    }
  };
  
  const handleAddressChange = (newAddress: string) => {
    setSchoolAddress(newAddress);
  };

  const handleSearch = useCallback(async () => {
    const { studentName, fatherName, rollNumber } = searchCriteria;
    if (!studentName || !fatherName || !rollNumber) {
      setError("All fields are required.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setFoundResult(null);

    try {
      // Search within the current state of results
      const result = await fetchResult(studentName, fatherName, rollNumber, results);
      if (result) {
        setFoundResult(result);
      } else {
        setError("Result not found. Please check the details and try again.");
      }
    } catch (e) {
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, [searchCriteria, results]);
  
  const handleGoBack = () => {
    setFoundResult(null);
    setError(null);
    setSearchCriteria({ studentName: '', fatherName: '', rollNumber: '' });
  };

  const handleAdminLoginClick = () => {
    setAdminLoginError(null);
    setShowAdminLogin(true);
  };

  const handleAdminLoginSubmit = (password: string) => {
    if (password.trim() === 'admin123') {
      setIsAdminView(true);
      setShowAdminLogin(false);
      setAdminLoginError(null);
    } else {
      setAdminLoginError("Incorrect password. Please try again.");
    }
  };

  const handleAdminLoginClose = () => {
    setShowAdminLogin(false);
    setAdminLoginError(null);
  };

  const handleLogout = () => {
    setIsAdminView(false);
  };

  const handleSaveResult = (resultToSave: FullResult) => {
    setResults(prevResults => {
      // Using rollNumber as the unique identifier
      const existingIndex = prevResults.findIndex(r => r.student.rollNumber === resultToSave.student.rollNumber);
      
      if (existingIndex > -1) {
        // Update existing result
        const updatedResults = [...prevResults];
        updatedResults[existingIndex] = resultToSave;
        return updatedResults;
      } else {
        // Add new result
        return [...prevResults, resultToSave];
      }
    });
  };

  const handleDeleteResult = (rollNumberToDelete: string) => {
    // Find all results that DO NOT match the roll number to delete.
    const updatedResults = results.filter(
      (result) => result.student.rollNumber !== rollNumberToDelete
    );
    // Update the state with the new, filtered list.
    setResults(updatedResults);
  };


  return (
    <div className="min-h-screen bg-brand-gray text-brand-indigo flex flex-col">
      <Header schoolLogo={schoolLogo} schoolAddress={schoolAddress} />
      <main className="container mx-auto p-4 lg:p-8 flex-grow">
        <div className="max-w-4xl mx-auto">
          {isAdminView ? (
            <AdminPanel 
              results={results}
              onSave={handleSaveResult}
              onDelete={handleDeleteResult}
              onLogout={handleLogout}
              currentLogo={schoolLogo}
              onLogoUpload={handleLogoUpload}
              currentAddress={schoolAddress}
              onAddressChange={handleAddressChange}
            />
          ) : !foundResult ? (
            <ResultForm
              criteria={searchCriteria}
              setCriteria={setSearchCriteria}
              onSearch={handleSearch}
              isLoading={isLoading}
              error={error}
            />
          ) : (
            <ResultDisplay result={foundResult} onGoBack={handleGoBack} schoolLogo={schoolLogo} schoolAddress={schoolAddress} />
          )}
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm no-print">
        <p>&copy; {new Date().getFullYear()} Utkarsh Public School. All Rights Reserved.</p>
        <button onClick={handleAdminLoginClick} className="mt-2 text-xs text-gray-400 hover:text-brand-indigo hover:underline">
          Admin Login
        </button>
      </footer>
      {showAdminLogin && (
        <AdminLoginModal
          onLogin={handleAdminLoginSubmit}
          onClose={handleAdminLoginClose}
          error={adminLoginError}
        />
      )}
    </div>
  );
};

export default App;