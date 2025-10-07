import React, { useState, useEffect } from 'react';
import { FullResult, SubjectResult, ResultStatus } from '../types';

interface ResultEditModalProps {
  result: FullResult | null;
  allResults: FullResult[];
  onSave: (result: FullResult) => void;
  onClose: () => void;
}

const BLANK_RESULT: FullResult = {
  student: { name: '', fatherName: '', motherName: '', rollNumber: '', class: '', photoUrl: '' },
  status: 'Pass',
  marks: [{ subject: 'English', maxMarks: 100, marksObtained: 0, grade: '' }],
};

const ResultEditModal: React.FC<ResultEditModalProps> = ({ result, allResults, onSave, onClose }) => {
  const [formData, setFormData] = useState<FullResult>(BLANK_RESULT);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If we are editing an existing result, populate the form
    // Create a deep copy to avoid mutating the original state directly
    if (result) {
      setFormData(JSON.parse(JSON.stringify(result)));
    } else {
      setFormData(BLANK_RESULT);
    }
  }, [result]);

  const handleStudentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      student: { ...prev.student, [name]: value },
    }));
  };
  
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData(prev => ({
        ...prev,
        status: e.target.value as ResultStatus,
    }));
  };

  const handleMarkChange = (index: number, field: keyof SubjectResult, value: string | number) => {
    const newMarks = [...formData.marks];
    (newMarks[index] as any)[field] = field === 'subject' || field === 'grade' ? value : Number(value);
    setFormData(prev => ({ ...prev, marks: newMarks }));
  };
  
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }
        if (file.size > 1 * 1024 * 1024) { // 1MB limit for student photos
            alert('File is too large. Please select an image under 1MB.');
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData(prev => ({
                ...prev,
                student: { ...prev.student, photoUrl: reader.result as string },
            }));
        };
        reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
      setFormData(prev => ({
          ...prev,
          student: { ...prev.student, photoUrl: '' },
      }));
  };

  const addSubject = () => {
    setFormData(prev => ({
      ...prev,
      marks: [...prev.marks, { subject: '', maxMarks: 100, marksObtained: 0, grade: '' }],
    }));
  };

  const removeSubject = (index: number) => {
    if (formData.marks.length <= 1) {
      alert("At least one subject is required.");
      return;
    }
    const newMarks = formData.marks.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, marks: newMarks }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, fatherName, rollNumber, class: studentClass } = formData.student;

    // Basic Validation
    if (!name || !fatherName || !rollNumber || !studentClass) {
        setError("Please fill all student details.");
        return;
    }
    for(const mark of formData.marks) {
        if (!mark.subject || isNaN(mark.maxMarks) || isNaN(mark.marksObtained)) {
            setError("Please ensure all subject fields are filled correctly.");
            return;
        }
    }

    // Duplicate Roll Number Check for NEW students
    const isEditing = result !== null;
    if (!isEditing) {
        const trimmedRollNumber = rollNumber.trim();
        if (allResults.some(r => r.student.rollNumber.trim() === trimmedRollNumber)) {
            setError(`A student with Roll Number "${trimmedRollNumber}" already exists. Please use a unique roll number.`);
            return;
        }
    }

    setError(null);
    onSave(formData);
  };
  
  const isEditing = result !== null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl my-8 animate-fade-in">
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b">
            <h3 className="text-xl font-bold text-brand-indigo">{isEditing ? 'Edit Student Result' : 'Add New Student Result'}</h3>
          </div>
          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
             {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-md relative text-sm" role="alert">
                    <span>{error}</span>
                </div>
             )}

            <fieldset className="border p-4 rounded-md">
                <legend className="text-lg font-semibold px-2 col-span-full">Student Details</legend>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="rollNumber" className="block text-sm font-medium text-gray-700">Roll Number</label>
                        <input type="text" name="rollNumber" value={formData.student.rollNumber} onChange={handleStudentChange} required disabled={isEditing}
                         className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm disabled:bg-gray-100"/>
                    </div>
                     <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Student Name</label>
                        <input type="text" name="name" value={formData.student.name} onChange={handleStudentChange} required
                         className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm"/>
                    </div>
                    <div>
                        <label htmlFor="fatherName" className="block text-sm font-medium text-gray-700">Father's Name</label>
                        <input type="text" name="fatherName" value={formData.student.fatherName} onChange={handleStudentChange} required
                         className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm"/>
                    </div>
                    <div>
                        <label htmlFor="motherName" className="block text-sm font-medium text-gray-700">Mother's Name</label>
                        <input type="text" name="motherName" value={formData.student.motherName} onChange={handleStudentChange} required
                         className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm"/>
                    </div>
                     <div>
                        <label htmlFor="class" className="block text-sm font-medium text-gray-700">Class</label>
                        <input type="text" name="class" value={formData.student.class} onChange={handleStudentChange} required
                         className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm"/>
                    </div>
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Result Status</label>
                        <select name="status" value={formData.status} onChange={handleStatusChange} required
                         className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm">
                            <option value="Pass">Pass</option>
                            <option value="Fail">Fail</option>
                            <option value="Topper">Topper</option>
                            <option value="1st">1st Place</option>
                            <option value="2nd">2nd Place</option>
                            <option value="3rd">3rd Place</option>
                        </select>
                    </div>
                 </div>
                 <div className="md:col-span-2 mt-4">
                    <label className="block text-sm font-medium text-gray-700">Student Photo (Optional)</label>
                    <div className="mt-1 flex items-center gap-4">
                        <div className="w-24 h-24 bg-gray-100 rounded-md flex items-center justify-center border-2 border-dashed">
                            {formData.student.photoUrl ? (
                                <img src={formData.student.photoUrl} alt="Student" className="object-cover h-full w-full rounded-md" />
                            ) : (
                                <span className="text-xs text-gray-500 text-center">No Photo</span>
                            )}
                        </div>
                        <div>
                            <label htmlFor="photo-upload" className="cursor-pointer py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                Upload Photo
                            </label>
                            <input id="photo-upload" name="photo-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handlePhotoChange} />
                            {formData.student.photoUrl && (
                                <button type="button" onClick={removePhoto} className="ml-2 text-xs text-red-600 hover:underline">
                                    Remove
                                </button>
                            )}
                            <p className="text-xs text-gray-500 mt-1">PNG or JPG up to 1MB.</p>
                        </div>
                    </div>
                </div>
            </fieldset>

            <fieldset className="border p-4 rounded-md">
                <legend className="text-lg font-semibold px-2">Marks Details</legend>
                 {formData.marks.map((mark, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-center mb-2 p-2 rounded-md hover:bg-gray-50">
                        <div className="col-span-4">
                            <label className="text-xs text-gray-600">Subject</label>
                            <input type="text" value={mark.subject} onChange={e => handleMarkChange(index, 'subject', e.target.value)} required className="w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                        <div className="col-span-2">
                            <label className="text-xs text-gray-600">Obtained</label>
                            <input type="number" value={mark.marksObtained} onChange={e => handleMarkChange(index, 'marksObtained', e.target.value)} required className="w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                         <div className="col-span-2">
                            <label className="text-xs text-gray-600">Max Marks</label>
                            <input type="number" value={mark.maxMarks} onChange={e => handleMarkChange(index, 'maxMarks', e.target.value)} required className="w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                        <div className="col-span-2">
                             <label className="text-xs text-gray-600">Grade</label>
                             <input type="text" value={mark.grade} onChange={e => handleMarkChange(index, 'grade', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                        <div className="col-span-2 flex justify-end pt-4">
                            <button type="button" onClick={() => removeSubject(index)} 
                                className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100 text-xs">
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
                <button type="button" onClick={addSubject} className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium">+ Add Subject</button>
            </fieldset>

          </div>
          <div className="p-4 bg-gray-50 flex justify-end gap-3 rounded-b-lg">
            <button type="button" onClick={onClose}
              className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              Cancel
            </button>
            <button type="submit"
              className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-indigo hover:bg-opacity-90">
              {isEditing ? 'Save Changes' : 'Add Result'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResultEditModal;