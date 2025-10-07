import React, { useState } from 'react';
import { FullResult, ResultStatus } from '../types';
import ResultEditModal from './ResultEditModal';

interface AdminPanelProps {
  results: FullResult[];
  onLogout: () => void;
  onSave: (result: FullResult) => void;
  onDelete: (rollNumber: string) => void;
  currentLogo: string | null;
  onLogoUpload: (logoDataUrl: string) => void;
  currentAddress: string;
  onAddressChange: (address: string) => void;
}

const getStatusBadgeClass = (status: ResultStatus) => {
  switch (status) {
    case 'Pass':
      return 'bg-green-100 text-green-800';
    case 'Topper':
      return 'bg-yellow-100 text-yellow-800';
    case '1st':
      return 'bg-blue-100 text-blue-800';
    case '2nd':
      return 'bg-indigo-100 text-indigo-800';
    case '3rd':
      return 'bg-purple-100 text-purple-800';
    case 'Fail':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};


const AdminPanel: React.FC<AdminPanelProps> = ({ results, onLogout, onSave, onDelete, currentLogo, onLogoUpload, currentAddress, onAddressChange }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResult, setEditingResult] = useState<FullResult | null>(null);

  const handleAddNew = () => {
    setEditingResult(null); // Open modal for a new entry
    setIsModalOpen(true);
  };

  const handleEdit = (result: FullResult) => {
    setEditingResult(result); // Open modal to edit existing
    setIsModalOpen(true);
  };

  const handleDelete = (rollNumber: string, studentName: string) => {
    if (window.confirm(`Are you sure you want to delete the result for ${studentName}?`)) {
      onDelete(rollNumber);
    }
  };

  const handleSaveAndCloseModal = (result: FullResult) => {
    onSave(result);
    setIsModalOpen(false);
    setEditingResult(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingResult(null);
  };

  const handleLogoFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
      }
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert('File is too large. Please select an image under 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onLogoUpload(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };


  return (
    <>
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg border border-gray-200 animate-fade-in">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-brand-indigo">Admin Dashboard</h2>
          <div className="flex items-center gap-3">
             <button
              onClick={handleAddNew}
              className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-indigo hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              Add New Student
            </button>
            <button
              onClick={onLogout}
              className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mb-6 p-4 border rounded-lg bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">School Details Management</h3>
           <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-white rounded-md flex items-center justify-center border-2 border-dashed">
                {currentLogo ? (
                  <img src={currentLogo} alt="School Logo" className="object-contain h-full w-full p-1" />
                ) : (
                  <span className="text-xs text-gray-500 text-center">No Logo Set</span>
                )}
              </div>
              <div>
                <label htmlFor="logo-upload" className="cursor-pointer py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                  Change Logo
                </label>
                <input id="logo-upload" name="logo-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/svg+xml" onChange={handleLogoFileChange} />
                <p className="text-xs text-gray-500 mt-1">PNG, JPG, SVG up to 2MB.</p>
              </div>
            </div>
             <div>
              <label htmlFor="school-address" className="block text-sm font-medium text-gray-700 mb-1">
                School Address
              </label>
              <input
                id="school-address"
                name="school-address"
                type="text"
                value={currentAddress}
                onChange={(e) => onAddressChange(e.target.value)}
                className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="e.g., 123 Education Lane, Knowledge City"
              />
            </div>
          </div>
        </div>

        <p className="text-gray-600 mb-4">Showing all {results.length} student results stored in the system.</p>
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Photo
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Roll No.
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Father's Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Result Status
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {results.map((result) => (
                <tr key={result.student.rollNumber} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {result.student.photoUrl ? (
                            <img className="w-10 h-10 rounded-full object-cover" src={result.student.photoUrl} alt={result.student.name} />
                        ) : (
                            <span className="text-sm font-bold text-gray-500">{result.student.name.charAt(0)}</span>
                        )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {result.student.rollNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {result.student.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {result.student.fatherName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(result.status)}`}>
                        {result.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(result)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                    <button onClick={() => handleDelete(result.student.rollNumber, result.student.name)} className="text-red-600 hover:text-red-900 ml-4">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && (
        <ResultEditModal
          result={editingResult}
          allResults={results}
          onSave={handleSaveAndCloseModal}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default AdminPanel;