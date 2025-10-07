import React, { useState } from 'react';
import { FullResult } from '../types';
import { SCHOOL_INFO } from '../constants';
import SchoolIcon from './icons/CodeIcon';

declare const html2canvas: any;
declare const jspdf: any;

interface MarksheetProps {
  result: FullResult;
  onClose: () => void;
  schoolLogo: string | null;
  schoolAddress: string;
}

const Marksheet: React.FC<MarksheetProps> = ({ result, onClose, schoolLogo, schoolAddress }) => {
  const { student, marks, status } = result;
  const [isDownloading, setIsDownloading] = useState(false);

  const totalMarksObtained = marks.reduce((acc, mark) => acc + mark.marksObtained, 0);
  const totalMaxMarks = marks.reduce((acc, mark) => acc + mark.maxMarks, 0);
  const percentage = totalMaxMarks > 0 ? ((totalMarksObtained / totalMaxMarks) * 100).toFixed(2) : 0;

  const handlePrint = () => {
    window.print();
  };
  
  const handleDownload = () => {
    const { jsPDF } = jspdf;
    const input = document.getElementById('marksheet');
    if (!input) {
      console.error("Marksheet element not found!");
      return;
    }

    setIsDownloading(true);

    html2canvas(input, { scale: 2, useCORS: true })
      .then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        // A4 size in mm: 210 x 297
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        
        let imgWidth = pdfWidth - 20; // Margin
        let imgHeight = imgWidth / ratio;
        
        if (imgHeight > pdfHeight - 20) {
            imgHeight = pdfHeight - 20;
            imgWidth = imgHeight * ratio;
        }

        const x = (pdfWidth - imgWidth) / 2;
        const y = 10; // Top margin

        pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
        pdf.save(`Marksheet-${student.rollNumber}-${student.name.replace(' ', '_')}.pdf`);
      })
      .catch(err => {
        console.error("Error generating PDF:", err);
        alert("Failed to download marksheet. Please try again.");
      })
      .finally(() => {
        setIsDownloading(false);
      });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center no-print">
            <h3 className="text-lg font-bold text-brand-indigo">Student Marksheet</h3>
            <div>
                 <button 
                    onClick={handleDownload} 
                    disabled={isDownloading}
                    className="bg-green-600 text-white px-4 py-2 rounded-md text-sm mr-2 hover:bg-green-700 transition-colors disabled:bg-green-300 disabled:cursor-not-allowed">
                     {isDownloading ? 'Downloading...' : 'Download'}
                 </button>
                 <button onClick={handlePrint} className="bg-brand-indigo text-white px-4 py-2 rounded-md text-sm mr-2 hover:bg-opacity-90">Print</button>
                 <button onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md text-sm hover:bg-gray-300">&times;</button>
            </div>
        </div>
        <div className="p-2 md:p-6 overflow-y-auto bg-gray-100">
            <div 
              className="p-8 border border-gray-300 bg-white printable-marksheet print-text-black shadow-lg mx-auto" 
              id="marksheet"
              style={{ maxWidth: '210mm' }}
            >
                <header className="flex items-center justify-between pb-4 border-b-2 border-brand-gold">
                    <div className="flex items-center gap-4">
                        {schoolLogo ? (
                           <img src={schoolLogo} alt="School Logo" className="w-16 h-16 object-contain" />
                        ) : (
                           <SchoolIcon className="w-16 h-16 text-brand-indigo print-text-black" />
                        )}
                        <div>
                             <h1 className="text-3xl font-bold text-brand-indigo print-text-black uppercase">{SCHOOL_INFO.name}</h1>
                             <p className="text-sm text-gray-600 print-text-black uppercase">{schoolAddress}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <h2 className="text-xl font-semibold text-brand-indigo print-text-black">ACADEMIC MARKSHEET</h2>
                        <p className="text-sm text-gray-500 print-text-black">Session: 2023-2024</p>
                    </div>
                </header>

                <section className="my-6 flex justify-between items-start">
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm flex-grow">
                        <div><strong>Student Name:</strong> {student.name}</div>
                        <div><strong>Class:</strong> {student.class}</div>
                        <div><strong>Father's Name:</strong> {student.fatherName}</div>
                        <div><strong>Roll Number:</strong> {student.rollNumber}</div>
                        <div><strong>Mother's Name:</strong> {student.motherName}</div>
                    </div>
                    {student.photoUrl && (
                        <div className="ml-8 w-28 h-36 border-2 border-gray-300 p-1 flex-shrink-0">
                            <img src={student.photoUrl} alt="Student Photo" className="object-cover w-full h-full" />
                        </div>
                    )}
                </section>

                <section className="my-6">
                    <table className="w-full border-collapse border border-gray-400 text-sm">
                        <thead className="bg-brand-indigo text-white print:bg-gray-200 print-text-black">
                            <tr>
                                <th className="border border-gray-300 p-2 text-left">Subject</th>
                                <th className="border border-gray-300 p-2">Max Marks</th>
                                <th className="border border-gray-300 p-2">Marks Obtained</th>
                                <th className="border border-gray-300 p-2">Grade / Remarks</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-900 print-text-black">
                            {marks.map((mark, index) => (
                                <tr key={index}>
                                    <td className="border border-gray-400 p-2">{mark.subject}</td>
                                    <td className="border border-gray-400 p-2 text-center">{mark.maxMarks}</td>
                                    <td className="border border-gray-400 p-2 text-center">{mark.marksObtained}</td>
                                    <td className="border border-gray-400 p-2 text-center">{mark.grade}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <section className="my-6 p-4 bg-brand-gray print:bg-gray-100 rounded-md grid grid-cols-2 gap-4 text-sm font-medium">
                     <div>
                        <strong>Total Marks:</strong> {totalMarksObtained} / {totalMaxMarks}
                     </div>
                     <div>
                        <strong>Percentage:</strong> {percentage}%
                     </div>
                     <div className="col-span-2">
                        <strong>Result:</strong> <span className={`font-bold ${status === 'Fail' ? 'text-red-600' : 'text-green-600'}`}>{status}</span>
                     </div>
                </section>

                 <footer className="mt-16 text-sm text-gray-600 print-text-black flex justify-between items-end">
                    <p>Generated on: {new Date().toLocaleDateString()}</p>
                    <div className="text-center">
                        <div className="w-32 border-b border-gray-400 mb-1"></div>
                        <p>Principal's Signature</p>
                    </div>
                </footer>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Marksheet;