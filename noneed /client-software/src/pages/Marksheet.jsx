// import { useState } from 'react';
// import { FiPrinter, FiDownload, FiSave, FiPlus, FiTrash2 } from 'react-icons/fi';

// const Marksheet = () => {
//   const [schoolInfo, setSchoolInfo] = useState({
//     name: 'SAYAPATRI SHISHU SADAN ENGLISH SCHOOL',
//     address: 'Itahari-19, Sunsari',
//     tel: '025-476245',
//     email: 'sayapatri_2046@gmail.com'
//   });
  
//   const [examInfo, setExamInfo] = useState({
//     examName: 'ANNUAL EXAMINATION',
//     year: '2076'
//   });
  
//   const [studentInfo, setStudentInfo] = useState({
//     name: 'Abhishek Rai',
//     batch: '2076',
//     class: '09',
//     rollNo: '1',
//     section: 'A'
//   });
  
//   const [subjects, setSubjects] = useState([
//     { sn: 1, name: 'ENGLISH', theoryGrade: 'B', practicalGrade: 'A+', finalGrade: 'B', gradePoint: 2.8 },
//     { sn: 2, name: 'NEPALI', theoryGrade: 'C', practicalGrade: 'A', finalGrade: 'C+', gradePoint: 2.4 },
//     { sn: 3, name: 'MATHS', theoryGrade: 'D+', practicalGrade: '', finalGrade: 'D+', gradePoint: 1.6 },
//     { sn: 4, name: 'SCIENCE', theoryGrade: 'E', practicalGrade: 'A', finalGrade: 'D+', gradePoint: 1.6 },
//     { sn: 5, name: 'SOCIAL STUDIES', theoryGrade: 'D+', practicalGrade: 'A', finalGrade: 'C', gradePoint: 2.0 },
//     { sn: 6, name: 'ENVIRON. HEALTH & POP.', theoryGrade: 'C+', practicalGrade: 'A', finalGrade: 'B', gradePoint: 2.8 },
//     { sn: 7, name: 'OPT I MATH', theoryGrade: 'D+', practicalGrade: '', finalGrade: 'D+', gradePoint: 1.6 },
//     { sn: 8, name: 'OPT II ACCOUNT', theoryGrade: 'C', practicalGrade: 'A', finalGrade: 'C+', gradePoint: 2.4 }
//   ]);
  
//   const [additionalInfo, setAdditionalInfo] = useState({
//     extraActivities: '',
//     totalGPA: '2.15',
//     remarks: 'Satisfactory',
//     attendance: '182',
//     issueDate: '2076/10/10'
//   });

//   const [isEditing, setIsEditing] = useState(true);

//   const addSubject = () => {
//     setSubjects([
//       ...subjects,
//       { sn: subjects.length + 1, name: '', theoryGrade: '', practicalGrade: '', finalGrade: '', gradePoint: 0 }
//     ]);
//   };

//   const removeSubject = (index) => {
//     const newSubjects = subjects.filter((_, i) => i !== index);
//     setSubjects(newSubjects.map((subject, i) => ({ ...subject, sn: i + 1 })));
//   };

//   const updateSubject = (index, field, value) => {
//     const newSubjects = [...subjects];
//     newSubjects[index][field] = value;
//     setSubjects(newSubjects);
//   };

//   const calculateGPA = () => {
//     const totalPoints = subjects.reduce((sum, subject) => sum + (parseFloat(subject.gradePoint) || 0), 0);
//     const gpa = subjects.length > 0 ? (totalPoints / subjects.length).toFixed(2) : '0.00';
//     setAdditionalInfo({ ...additionalInfo, totalGPA: gpa });
//   };

//   const saveToDatabase = async () => {
//     // This would connect to your backend API to save to MongoDB
//     try {
//       const marksheetData = {
//         schoolInfo,
//         examInfo,
//         studentInfo,
//         subjects,
//         additionalInfo
//       };
      
//       // Example API call - replace with your actual endpoint
//       /*
//       const response = await fetch('/api/marksheets', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(marksheetData),
//       });
      
//       if (response.ok) {
//         alert('Marksheet saved successfully!');
//       } else {
//         throw new Error('Failed to save marksheet');
//       }
//       */
      
//       alert('Marksheet data prepared for MongoDB save!');
//     } catch (error) {
//       console.error('Error saving marksheet:', error);
//       alert('Error saving marksheet. Please try again.');
//     }
//   };

//   const printMarksheet = () => {
//     setIsEditing(false);
//     setTimeout(() => {
//       window.print();
//       setIsEditing(true);
//     }, 500);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
//         <div className="p-6 bg-[#10B981] text-white">
//           <h1 className="text-2xl font-bold">Marksheet Generator</h1>
//           <p className="mt-2">Create professional marksheets for your school</p>
//         </div>
        
//         <div className="p-6">
//           {isEditing ? (
//             <div className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="bg-white p-4 rounded-lg border border-gray-200">
//                   <h2 className="text-lg font-semibold text-gray-800 mb-4">School Information</h2>
//                   <div className="space-y-3">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
//                       <input
//                         type="text"
//                         value={schoolInfo.name}
//                         onChange={(e) => setSchoolInfo({...schoolInfo, name: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
//                       <input
//                         type="text"
//                         value={schoolInfo.address}
//                         onChange={(e) => setSchoolInfo({...schoolInfo, address: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div className="grid grid-cols-2 gap-3">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
//                         <input
//                           type="text"
//                           value={schoolInfo.tel}
//                           onChange={(e) => setSchoolInfo({...schoolInfo, tel: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//                         <input
//                           type="email"
//                           value={schoolInfo.email}
//                           onChange={(e) => setSchoolInfo({...schoolInfo, email: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white p-4 rounded-lg border border-gray-200">
//                   <h2 className="text-lg font-semibold text-gray-800 mb-4">Exam Information</h2>
//                   <div className="space-y-3">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Exam Name</label>
//                       <input
//                         type="text"
//                         value={examInfo.examName}
//                         onChange={(e) => setExamInfo({...examInfo, examName: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
//                       <input
//                         type="text"
//                         value={examInfo.year}
//                         onChange={(e) => setExamInfo({...examInfo, year: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-white p-4 rounded-lg border border-gray-200">
//                 <h2 className="text-lg font-semibold text-gray-800 mb-4">Student Information</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
//                     <input
//                       type="text"
//                       value={studentInfo.name}
//                       onChange={(e) => setStudentInfo({...studentInfo, name: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Batch</label>
//                     <input
//                       type="text"
//                       value={studentInfo.batch}
//                       onChange={(e) => setStudentInfo({...studentInfo, batch: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
//                     <input
//                       type="text"
//                       value={studentInfo.class}
//                       onChange={(e) => setStudentInfo({...studentInfo, class: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Roll No.</label>
//                     <input
//                       type="text"
//                       value={studentInfo.rollNo}
//                       onChange={(e) => setStudentInfo({...studentInfo, rollNo: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
//                     <input
//                       type="text"
//                       value={studentInfo.section}
//                       onChange={(e) => setStudentInfo({...studentInfo, section: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-white p-4 rounded-lg border border-gray-200">
//                 <div className="flex justify-between items-center mb-4">
//                   <h2 className="text-lg font-semibold text-gray-800">Subjects & Grades</h2>
//                   <button
//                     onClick={addSubject}
//                     className="flex items-center px-3 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#0da271]"
//                   >
//                     <FiPlus className="mr-1" /> Add Subject
//                   </button>
//                 </div>
//                 <div className="overflow-x-auto">
//                   <table className="min-w-full divide-y divide-gray-200">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">S.N.</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Theory Grade</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Practical Grade</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final Grade</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade Point</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
//                       </tr>
//                     </thead>
//                     <tbody className="bg-white divide-y divide-gray-200">
//                       {subjects.map((subject, index) => (
//                         <tr key={index}>
//                           <td className="px-4 py-3 whitespace-nowrap">{subject.sn}</td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <input
//                               type="text"
//                               value={subject.name}
//                               onChange={(e) => updateSubject(index, 'name', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             />
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <select
//                               value={subject.theoryGrade}
//                               onChange={(e) => updateSubject(index, 'theoryGrade', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             >
//                               <option value="">Select</option>
//                               <option value="A+">A+</option>
//                               <option value="A">A</option>
//                               <option value="B+">B+</option>
//                               <option value="B">B</option>
//                               <option value="C+">C+</option>
//                               <option value="C">C</option>
//                               <option value="D+">D+</option>
//                               <option value="D">D</option>
//                               <option value="E">E</option>
//                             </select>
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <select
//                               value={subject.practicalGrade}
//                               onChange={(e) => updateSubject(index, 'practicalGrade', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             >
//                               <option value="">Select</option>
//                               <option value="A+">A+</option>
//                               <option value="A">A</option>
//                               <option value="B+">B+</option>
//                               <option value="B">B</option>
//                               <option value="C+">C+</option>
//                               <option value="C">C</option>
//                               <option value="D+">D+</option>
//                               <option value="D">D</option>
//                               <option value="E">E</option>
//                             </select>
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <select
//                               value={subject.finalGrade}
//                               onChange={(e) => updateSubject(index, 'finalGrade', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             >
//                               <option value="">Select</option>
//                               <option value="A+">A+</option>
//                               <option value="A">A</option>
//                               <option value="B+">B+</option>
//                               <option value="B">B</option>
//                               <option value="C+">C+</option>
//                               <option value="C">C</option>
//                               <option value="D+">D+</option>
//                               <option value="D">D</option>
//                               <option value="E">E</option>
//                             </select>
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <input
//                               type="number"
//                               step="0.1"
//                               min="0"
//                               max="4"
//                               value={subject.gradePoint}
//                               onChange={(e) => updateSubject(index, 'gradePoint', parseFloat(e.target.value))}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             />
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <button
//                               onClick={() => removeSubject(index)}
//                               className="text-red-500 hover:text-red-700"
//                             >
//                               <FiTrash2 />
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//                 <div className="mt-4 flex justify-end">
//                   <button
//                     onClick={calculateGPA}
//                     className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//                   >
//                     Calculate GPA
//                   </button>
//                 </div>
//               </div>

//               <div className="bg-white p-4 rounded-lg border border-gray-200">
//                 <h2 className="text-lg font-semibold text-gray-800 mb-4">Additional Information</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Extra Activities</label>
//                     <textarea
//                       value={additionalInfo.extraActivities}
//                       onChange={(e) => setAdditionalInfo({...additionalInfo, extraActivities: e.target.value})}
//                       rows={3}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Total GPA</label>
//                       <input
//                         type="text"
//                         value={additionalInfo.totalGPA}
//                         onChange={(e) => setAdditionalInfo({...additionalInfo, totalGPA: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
//                       <input
//                         type="text"
//                         value={additionalInfo.remarks}
//                         onChange={(e) => setAdditionalInfo({...additionalInfo, remarks: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div className="grid grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Attendance</label>
//                         <input
//                           type="text"
//                           value={additionalInfo.attendance}
//                           onChange={(e) => setAdditionalInfo({...additionalInfo, attendance: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
//                         <input
//                           type="text"
//                           value={additionalInfo.issueDate}
//                           onChange={(e) => setAdditionalInfo({...additionalInfo, issueDate: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex justify-end space-x-4">
//                 <button
//                   onClick={printMarksheet}
//                   className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
//                 >
//                   <FiPrinter className="mr-2" /> Print
//                 </button>
//                 <button
//                   onClick={saveToDatabase}
//                   className="flex items-center px-4 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#0da271]"
//                 >
//                   <FiSave className="mr-2" /> Save to Database
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <div className="marksheet-print bg-white p-8">
//               <div className="text-center mb-6">
//                 <h1 className="text-xl font-bold uppercase">{schoolInfo.name}</h1>
//                 <p>{schoolInfo.address}</p>
//                 <p>Tel: {schoolInfo.tel} E-mail: {schoolInfo.email}</p>
//               </div>
              
//               <div className="text-center mb-6">
//                 <h2 className="text-lg font-bold uppercase">{examInfo.examName} - {examInfo.year}</h2>
//                 <h3 className="text-md font-bold">GRADE - SHEET</h3>
//               </div>
              
//               <div className="mb-6">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <p><span className="font-semibold">Student Name :</span> {studentInfo.name}</p>
//                     <p><span className="font-semibold">Batch :</span> {studentInfo.batch}</p>
//                   </div>
//                   <div>
//                     <p><span className="font-semibold">Class :</span> {studentInfo.class}</p>
//                     <p><span className="font-semibold">Roll No. :</span> {studentInfo.rollNo}</p>
//                     <p><span className="font-semibold">Section :</span> {studentInfo.section}</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="mb-6 overflow-x-auto">
//                 <table className="min-w-full border border-gray-800">
//                   <thead>
//                     <tr>
//                       <th className="border border-gray-800 px-3 py-2">S.N.</th>
//                       <th className="border border-gray-800 px-3 py-2">SUBJECTS</th>
//                       <th className="border border-gray-800 px-3 py-2" colSpan="2">OBTAINED GRADE</th>
//                       <th className="border border-gray-800 px-3 py-2">FINAL GRADE</th>
//                       <th className="border border-gray-800 px-3 py-2">GRADE POINT</th>
//                     </tr>
//                     <tr>
//                       <th></th>
//                       <th></th>
//                       <th className="border border-gray-800 px-3 py-2">TH</th>
//                       <th className="border border-gray-800 px-3 py-2">PR</th>
//                       <th></th>
//                       <th></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {subjects.map((subject, index) => (
//                       <tr key={index}>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.sn}</td>
//                         <td className="border border-gray-800 px-3 py-2">{subject.name}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.theoryGrade}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.practicalGrade}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.finalGrade}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.gradePoint}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
              
//               <div className="mb-6">
//                 <p><span className="font-semibold">Extra Activities:</span> {additionalInfo.extraActivities}</p>
//                 <p><span className="font-semibold">Total GPA Obtained:</span> {additionalInfo.totalGPA}</p>
//                 <p><span className="font-semibold">Remarks:</span> {additionalInfo.remarks}</p>
//                 <p><span className="font-semibold">Attendance :</span> {additionalInfo.attendance}</p>
//                 <p><span className="font-semibold">Issue Date :</span> {additionalInfo.issueDate}</p>
//               </div>
              
//               <div className="mb-6 overflow-x-auto">
//                 <table className="min-w-full border border-gray-800">
//                   <thead>
//                     <tr>
//                       <th className="border border-gray-800 px-3 py-2" colSpan="3">Marks and Grade Points</th>
//                       <th className="border border-gray-800 px-3 py-2" colSpan="3">Remarks</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">90 to 100</td>
//                       <td className="border border-gray-800 px-3 py-2">A+</td>
//                       <td className="border border-gray-800 px-3 py-2">4.0</td>
//                       <td className="border border-gray-800 px-3 py-2">Outstanding</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">80 to below 90</td>
//                       <td className="border border-gray-800 px-3 py-2">A</td>
//                       <td className="border border-gray-800 px-3 py-2">3.6</td>
//                       <td className="border border-gray-800 px-3 py-2">Excellent</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">70 to below 80</td>
//                       <td className="border border-gray-800 px-3 py-2">B+</td>
//                       <td className="border border-gray-800 px-3 py-2">3.2</td>
//                       <td className="border border-gray-800 px-3 py-2">Very Good</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">60 to below 70</td>
//                       <td className="border border-gray-800 px-3 py-2">B</td>
//                       <td className="border border-gray-800 px-3 py-2">2.8</td>
//                       <td className="border border-gray-800 px-3 py-2">Good</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">50 to below 60</td>
//                       <td className="border border-gray-800 px-3 py-2">C+</td>
//                       <td className="border border-gray-800 px-3 py-2">2.4</td>
//                       <td className="border border-gray-800 px-3 py-2">Satisfactory</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">40 to below 50</td>
//                       <td className="border border-gray-800 px-3 py-2">C</td>
//                       <td className="border border-gray-800 px-3 py-2">2.0</td>
//                       <td className="border border-gray-800 px-3 py-2">Acceptable</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">30 to below 40</td>
//                       <td className="border border-gray-800 px-3 py-2">D+</td>
//                       <td className="border border-gray-800 px-3 py-2">1.6</td>
//                       <td className="border border-gray-800 px-3 py-2">Partly Acceptable</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">20 to below 30</td>
//                       <td className="border border-gray-800 px-3 py-2">D</td>
//                       <td className="border border-gray-800 px-3 py-2">1.2</td>
//                       <td className="border border-gray-800 px-3 py-2">Insufficient</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">0 to below 20</td>
//                       <td className="border border-gray-800 px-3 py-2">E</td>
//                       <td className="border border-gray-800 px-3 py-2">0.8</td>
//                       <td className="border border-gray-800 px-3 py-2">Very Insufficient</td>
//                     </tr>
//                   </tbody>
//                 </table>
//                 <p className="mt-2 text-sm">TH - Theory, PR - Practical, @ -Absent</p>
//               </div>
              
//               <div className="flex justify-between mt-10">
//                 <div>
//                   <p>Class Teacher</p>
//                 </div>
//                 <div className="text-center">
//                   <p>School Seal</p>
//                 </div>
//                 <div>
//                   <p>Principal</p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Marksheet;





// import { useState } from 'react';
// import { FiPrinter, FiDownload, FiSave, FiPlus, FiTrash2 } from 'react-icons/fi';

// const Marksheet = () => {
//   const [schoolInfo, setSchoolInfo] = useState({
//     name: 'SAYAPATRI SHISHU SADAN ENGLISH SCHOOL',
//     address: 'Itahari-19, Sunsari',
//     tel: '025-476245',
//     email: 'sayapatri_2046@gmail.com'
//   });
  
//   const [examInfo, setExamInfo] = useState({
//     examName: 'ANNUAL EXAMINATION',
//     year: '2076'
//   });
  
//   const [studentInfo, setStudentInfo] = useState({
//     name: 'Abhishek Rai',
//     batch: '2076',
//     class: '09',
//     rollNo: '1',
//     section: 'A'
//   });
  
//   const [subjects, setSubjects] = useState([
//     { sn: 1, name: 'ENGLISH', theoryGrade: 'B', practicalGrade: 'A+', finalGrade: 'B', gradePoint: 2.8 },
//     { sn: 2, name: 'NEPALI', theoryGrade: 'C', practicalGrade: 'A', finalGrade: 'C+', gradePoint: 2.4 },
//     { sn: 3, name: 'MATHS', theoryGrade: 'D+', practicalGrade: '', finalGrade: 'D+', gradePoint: 1.6 },
//     { sn: 4, name: 'SCIENCE', theoryGrade: 'E', practicalGrade: 'A', finalGrade: 'D+', gradePoint: 1.6 },
//     { sn: 5, name: 'SOCIAL STUDIES', theoryGrade: 'D+', practicalGrade: 'A', finalGrade: 'C', gradePoint: 2.0 },
//     { sn: 6, name: 'ENVIRON. HEALTH & POP.', theoryGrade: 'C+', practicalGrade: 'A', finalGrade: 'B', gradePoint: 2.8 },
//     { sn: 7, name: 'OPT I MATH', theoryGrade: 'D+', practicalGrade: '', finalGrade: 'D+', gradePoint: 1.6 },
//     { sn: 8, name: 'OPT II ACCOUNT', theoryGrade: 'C', practicalGrade: 'A', finalGrade: 'C+', gradePoint: 2.4 }
//   ]);
  
//   const [additionalInfo, setAdditionalInfo] = useState({
//     extraActivities: '',
//     totalGPA: '2.15',
//     remarks: 'Satisfactory',
//     attendance: '182',
//     issueDate: '2076/10/10'
//   });

//   const [isEditing, setIsEditing] = useState(true);

//   const addSubject = () => {
//     setSubjects([
//       ...subjects,
//       { sn: subjects.length + 1, name: '', theoryGrade: '', practicalGrade: '', finalGrade: '', gradePoint: 0 }
//     ]);
//   };

//   const removeSubject = (index) => {
//     const newSubjects = subjects.filter((_, i) => i !== index);
//     setSubjects(newSubjects.map((subject, i) => ({ ...subject, sn: i + 1 })));
//   };

//   const updateSubject = (index, field, value) => {
//     const newSubjects = [...subjects];
//     newSubjects[index][field] = value;
//     setSubjects(newSubjects);
//   };

//   const calculateGPA = () => {
//     const totalPoints = subjects.reduce((sum, subject) => sum + (parseFloat(subject.gradePoint) || 0), 0);
//     const gpa = subjects.length > 0 ? (totalPoints / subjects.length).toFixed(2) : '0.00';
//     setAdditionalInfo({ ...additionalInfo, totalGPA: gpa });
//   };

//   const saveToDatabase = async () => {
//     try {
//       const marksheetData = {
//         schoolInfo,
//         examInfo,
//         studentInfo,
//         subjects,
//         additionalInfo
//       };
      
//       console.log('Saving marksheet data:', marksheetData);
//       alert('Marksheet data prepared for MongoDB save!');
//     } catch (error) {
//       console.error('Error saving marksheet:', error);
//       alert('Error saving marksheet. Please try again.');
//     }
//   };

//   const printMarksheet = () => {
//     setIsEditing(false);
//     setTimeout(() => {
//       window.print();
//       setIsEditing(true);
//     }, 500);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
//         <div className="p-6 bg-[#10B981] text-white">
//           <h1 className="text-2xl font-bold">Marksheet Generator</h1>
//           <p className="mt-2">Create professional marksheets for your school</p>
//         </div>
        
//         <div className="p-6">
//           {isEditing ? (
//             <div className="space-y-6">
//               {/* School and Exam Info */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="bg-white p-4 rounded-lg border border-gray-200">
//                   <h2 className="text-lg font-semibold text-gray-800 mb-4">School Information</h2>
//                   <div className="space-y-3">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
//                       <input
//                         type="text"
//                         value={schoolInfo.name}
//                         onChange={(e) => setSchoolInfo({...schoolInfo, name: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
//                       <input
//                         type="text"
//                         value={schoolInfo.address}
//                         onChange={(e) => setSchoolInfo({...schoolInfo, address: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div className="grid grid-cols-2 gap-3">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
//                         <input
//                           type="text"
//                           value={schoolInfo.tel}
//                           onChange={(e) => setSchoolInfo({...schoolInfo, tel: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//                         <input
//                           type="email"
//                           value={schoolInfo.email}
//                           onChange={(e) => setSchoolInfo({...schoolInfo, email: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="bg-white p-4 rounded-lg border border-gray-200">
//                   <h2 className="text-lg font-semibold text-gray-800 mb-4">Exam Information</h2>
//                   <div className="space-y-3">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Exam Name</label>
//                       <input
//                         type="text"
//                         value={examInfo.examName}
//                         onChange={(e) => setExamInfo({...examInfo, examName: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
//                       <input
//                         type="text"
//                         value={examInfo.year}
//                         onChange={(e) => setExamInfo({...examInfo, year: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Student Information */}
//               <div className="bg-white p-4 rounded-lg border border-gray-200">
//                 <h2 className="text-lg font-semibold text-gray-800 mb-4">Student Information</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
//                     <input
//                       type="text"
//                       value={studentInfo.name}
//                       onChange={(e) => setStudentInfo({...studentInfo, name: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Batch</label>
//                     <input
//                       type="text"
//                       value={studentInfo.batch}
//                       onChange={(e) => setStudentInfo({...studentInfo, batch: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
//                     <input
//                       type="text"
//                       value={studentInfo.class}
//                       onChange={(e) => setStudentInfo({...studentInfo, class: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Roll No.</label>
//                     <input
//                       type="text"
//                       value={studentInfo.rollNo}
//                       onChange={(e) => setStudentInfo({...studentInfo, rollNo: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
//                     <input
//                       type="text"
//                       value={studentInfo.section}
//                       onChange={(e) => setStudentInfo({...studentInfo, section: e.target.value})}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Subjects & Grades */}
//               <div className="bg-white p-4 rounded-lg border border-gray-200">
//                 <div className="flex justify-between items-center mb-4">
//                   <h2 className="text-lg font-semibold text-gray-800">Subjects & Grades</h2>
//                   <button
//                     onClick={addSubject}
//                     className="flex items-center px-3 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#0da271]"
//                   >
//                     <FiPlus className="mr-1" /> Add Subject
//                   </button>
//                 </div>
//                 <div className="overflow-x-auto">
//                   <table className="min-w-full divide-y divide-gray-200">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">S.N.</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Theory Grade</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Practical Grade</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final Grade</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade Point</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
//                       </tr>
//                     </thead>
//                     <tbody className="bg-white divide-y divide-gray-200">
//                       {subjects.map((subject, index) => (
//                         <tr key={index}>
//                           <td className="px-4 py-3 whitespace-nowrap">{subject.sn}</td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <input
//                               type="text"
//                               value={subject.name}
//                               onChange={(e) => updateSubject(index, 'name', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             />
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <select
//                               value={subject.theoryGrade}
//                               onChange={(e) => updateSubject(index, 'theoryGrade', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             >
//                               <option value="">Select</option>
//                               <option value="A+">A+</option>
//                               <option value="A">A</option>
//                               <option value="B+">B+</option>
//                               <option value="B">B</option>
//                               <option value="C+">C+</option>
//                               <option value="C">C</option>
//                               <option value="D+">D+</option>
//                               <option value="D">D</option>
//                               <option value="E">E</option>
//                             </select>
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <select
//                               value={subject.practicalGrade}
//                               onChange={(e) => updateSubject(index, 'practicalGrade', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             >
//                               <option value="">Select</option>
//                               <option value="A+">A+</option>
//                               <option value="A">A</option>
//                               <option value="B+">B+</option>
//                               <option value="B">B</option>
//                               <option value="C+">C+</option>
//                               <option value="C">C</option>
//                               <option value="D+">D+</option>
//                               <option value="D">D</option>
//                               <option value="E">E</option>
//                             </select>
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <select
//                               value={subject.finalGrade}
//                               onChange={(e) => updateSubject(index, 'finalGrade', e.target.value)}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             >
//                               <option value="">Select</option>
//                               <option value="A+">A+</option>
//                               <option value="A">A</option>
//                               <option value="B+">B+</option>
//                               <option value="B">B</option>
//                               <option value="C+">C+</option>
//                               <option value="C">C</option>
//                               <option value="D+">D+</option>
//                               <option value="D">D</option>
//                               <option value="E">E</option>
//                             </select>
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <input
//                               type="number"
//                               step="0.1"
//                               min="0"
//                               max="4"
//                               value={subject.gradePoint}
//                               onChange={(e) => updateSubject(index, 'gradePoint', parseFloat(e.target.value))}
//                               className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
//                             />
//                           </td>
//                           <td className="px-4 py-3 whitespace-nowrap">
//                             <button
//                               onClick={() => removeSubject(index)}
//                               className="text-red-500 hover:text-red-700"
//                             >
//                               <FiTrash2 />
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//                 <div className="mt-4 flex justify-end">
//                   <button
//                     onClick={calculateGPA}
//                     className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//                   >
//                     Calculate GPA
//                   </button>
//                 </div>
//               </div>

//               {/* Additional Information */}
//               <div className="bg-white p-4 rounded-lg border border-gray-200">
//                 <h2 className="text-lg font-semibold text-gray-800 mb-4">Additional Information</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Extra Activities</label>
//                     <textarea
//                       value={additionalInfo.extraActivities}
//                       onChange={(e) => setAdditionalInfo({...additionalInfo, extraActivities: e.target.value})}
//                       rows={3}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                     />
//                   </div>
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Total GPA</label>
//                       <input
//                         type="text"
//                         value={additionalInfo.totalGPA}
//                         onChange={(e) => setAdditionalInfo({...additionalInfo, totalGPA: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
//                       <input
//                         type="text"
//                         value={additionalInfo.remarks}
//                         onChange={(e) => setAdditionalInfo({...additionalInfo, remarks: e.target.value})}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                       />
//                     </div>
//                     <div className="grid grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Attendance</label>
//                         <input
//                           type="text"
//                           value={additionalInfo.attendance}
//                           onChange={(e) => setAdditionalInfo({...additionalInfo, attendance: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
//                         <input
//                           type="text"
//                           value={additionalInfo.issueDate}
//                           onChange={(e) => setAdditionalInfo({...additionalInfo, issueDate: e.target.value})}
//                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex justify-end space-x-4">
//                 <button
//                   onClick={printMarksheet}
//                   className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
//                 >
//                   <FiPrinter className="mr-2" /> Print
//                 </button>
//                 <button
//                   onClick={saveToDatabase}
//                   className="flex items-center px-4 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#0da271]"
//                 >
//                   <FiSave className="mr-2" /> Save to Database
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <div className="marksheet-print bg-white p-8">
//               {/* Print view content */}
//               <div className="text-center mb-6">
//                 <h1 className="text-xl font-bold uppercase">{schoolInfo.name}</h1>
//                 <p>{schoolInfo.address}</p>
//                 <p>Tel: {schoolInfo.tel} E-mail: {schoolInfo.email}</p>
//               </div>
              
//               <div className="text-center mb-6">
//                 <h2 className="text-lg font-bold uppercase">{examInfo.examName} - {examInfo.year}</h2>
//                 <h3 className="text-md font-bold">GRADE - SHEET</h3>
//               </div>
              
//               {/* Student Info */}
//               <div className="mb-6">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <p><span className="font-semibold">Student Name :</span> {studentInfo.name}</p>
//                     <p><span className="font-semibold">Batch :</span> {studentInfo.batch}</p>
//                   </div>
//                   <div>
//                     <p><span className="font-semibold">Class :</span> {studentInfo.class}</p>
//                     <p><span className="font-semibold">Roll No. :</span> {studentInfo.rollNo}</p>
//                     <p><span className="font-semibold">Section :</span> {studentInfo.section}</p>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Subjects Table */}
//               <div className="mb-6 overflow-x-auto">
//                 <table className="min-w-full border border-gray-800">
//                   <thead>
//                     <tr>
//                       <th className="border border-gray-800 px-3 py-2">S.N.</th>
//                       <th className="border border-gray-800 px-3 py-2">SUBJECTS</th>
//                       <th className="border border-gray-800 px-3 py-2" colSpan="2">OBTAINED GRADE</th>
//                       <th className="border border-gray-800 px-3 py-2">FINAL GRADE</th>
//                       <th className="border border-gray-800 px-3 py-2">GRADE POINT</th>
//                     </tr>
//                     <tr>
//                       <th></th>
//                       <th></th>
//                       <th className="border border-gray-800 px-3 py-2">TH</th>
//                       <th className="border border-gray-800 px-3 py-2">PR</th>
//                       <th></th>
//                       <th></th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {subjects.map((subject, index) => (
//                       <tr key={index}>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.sn}</td>
//                         <td className="border border-gray-800 px-3 py-2">{subject.name}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.theoryGrade}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.practicalGrade}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.finalGrade}</td>
//                         <td className="border border-gray-800 px-3 py-2 text-center">{subject.gradePoint}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
              
//               {/* Additional Info */}
//               <div className="mb-6">
//                 <p><span className="font-semibold">Extra Activities:</span> {additionalInfo.extraActivities}</p>
//                 <p><span className="font-semibold">Total GPA Obtained:</span> {additionalInfo.totalGPA}</p>
//                 <p><span className="font-semibold">Remarks:</span> {additionalInfo.remarks}</p>
//                 <p><span className="font-semibold">Attendance :</span> {additionalInfo.attendance}</p>
//                 <p><span className="font-semibold">Issue Date :</span> {additionalInfo.issueDate}</p>
//               </div>
              
//               {/* Grade Scale Table */}
//               <div className="mb-6 overflow-x-auto">
//                 <table className="min-w-full border border-gray-800">
//                   <thead>
//                     <tr>
//                       <th className="border border-gray-800 px-3 py-2" colSpan="3">Marks and Grade Points</th>
//                       <th className="border border-gray-800 px-3 py-2" colSpan="3">Remarks</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">90 to 100</td>
//                       <td className="border border-gray-800 px-3 py-2">A+</td>
//                       <td className="border border-gray-800 px-3 py-2">4.0</td>
//                       <td className="border border-gray-800 px-3 py-2">Outstanding</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">80 to below 90</td>
//                       <td className="border border-gray-800 px-3 py-2">A</td>
//                       <td className="border border-gray-800 px-3 py-2">3.6</td>
//                       <td className="border border-gray-800 px-3 py-2">Excellent</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">70 to below 80</td>
//                       <td className="border border-gray-800 px-3 py-2">B+</td>
//                       <td className="border border-gray-800 px-3 py-2">3.2</td>
//                       <td className="border border-gray-800 px-3 py-2">Very Good</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">60 to below 70</td>
//                       <td className="border border-gray-800 px-3 py-2">B</td>
//                       <td className="border border-gray-800 px-3 py-2">2.8</td>
//                       <td className="border border-gray-800 px-3 py-2">Good</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">50 to below 60</td>
//                       <td className="border border-gray-800 px-3 py-2">C+</td>
//                       <td className="border border-gray-800 px-3 py-2">2.4</td>
//                       <td className="border border-gray-800 px-3 py-2">Satisfactory</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">40 to below 50</td>
//                       <td className="border border-gray-800 px-3 py-2">C</td>
//                       <td className="border border-gray-800 px-3 py-2">2.0</td>
//                       <td className="border border-gray-800 px-3 py-2">Acceptable</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">30 to below 40</td>
//                       <td className="border border-gray-800 px-3 py-2">D+</td>
//                       <td className="border border-gray-800 px-3 py-2">1.6</td>
//                       <td className="border border-gray-800 px-3 py-2">Partly Acceptable</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">20 to below 30</td>
//                       <td className="border border-gray-800 px-3 py-2">D</td>
//                       <td className="border border-gray-800 px-3 py-2">1.2</td>
//                       <td className="border border-gray-800 px-3 py-2">Insufficient</td>
//                     </tr>
//                     <tr>
//                       <td className="border border-gray-800 px-3 py-2">0 to below 20</td>
//                       <td className="border border-gray-800 px-3 py-2">E</td>
//                       <td className="border border-gray-800 px-3 py-2">0.8</td>
//                       <td className="border border-gray-800 px-3 py-2">Very Insufficient</td>
//                     </tr>
//                   </tbody>
//                 </table>
//                 <p className="mt-2 text-sm">TH - Theory, PR - Practical, @ -Absent</p>
//               </div>
              
//               {/* Signatures */}
//               <div className="flex justify-between mt-10">
//                 <div>
//                   <p>Class Teacher</p>
//                 </div>
//                 <div className="text-center">
//                   <p>School Seal</p>
//                 </div>
//                 <div>
//                   <p>Principal</p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Marksheet;












import { useState, useEffect } from 'react';
import { FiPrinter, FiDownload, FiSave, FiPlus, FiTrash2, FiUserPlus, FiUsers, FiEdit, FiEye } from 'react-icons/fi';

const Marksheet = () => {
  // State for managing multiple students
  const [students, setStudents] = useState([]);
  const [selectedStudentIndex, setSelectedStudentIndex] = useState(0);
  const [isAddingNew, setIsAddingNew] = useState(false);
  
  // Current student data (for editing)
  const [schoolInfo, setSchoolInfo] = useState({
    name: 'SAYAPATRI SHISHU SADAN ENGLISH SCHOOL',
    address: 'Itahari-19, Sunsari',
    tel: '025-476245',
    email: 'sayapatri_2046@gmail.com'
  });
  
  const [examInfo, setExamInfo] = useState({
    examName: 'ANNUAL EXAMINATION',
    year: '2076'
  });
  
  const [studentInfo, setStudentInfo] = useState({
    name: 'Abhishek Rai',
    batch: '2076',
    class: '09',
    rollNo: '1',
    section: 'A'
  });
  
  const [subjects, setSubjects] = useState([
    { sn: 1, name: 'ENGLISH', theoryGrade: 'B', practicalGrade: 'A+', finalGrade: 'B', gradePoint: 2.8 },
    { sn: 2, name: 'NEPALI', theoryGrade: 'C', practicalGrade: 'A', finalGrade: 'C+', gradePoint: 2.4 },
    { sn: 3, name: 'MATHS', theoryGrade: 'D+', practicalGrade: '', finalGrade: 'D+', gradePoint: 1.6 },
    { sn: 4, name: 'SCIENCE', theoryGrade: 'E', practicalGrade: 'A', finalGrade: 'D+', gradePoint: 1.6 },
    { sn: 5, name: 'SOCIAL STUDIES', theoryGrade: 'D+', practicalGrade: 'A', finalGrade: 'C', gradePoint: 2.0 },
    { sn: 6, name: 'ENVIRON. HEALTH & POP.', theoryGrade: 'C+', practicalGrade: 'A', finalGrade: 'B', gradePoint: 2.8 },
    { sn: 7, name: 'OPT I MATH', theoryGrade: 'D+', practicalGrade: '', finalGrade: 'D+', gradePoint: 1.6 },
    { sn: 8, name: 'OPT II ACCOUNT', theoryGrade: 'C', practicalGrade: 'A', finalGrade: 'C+', gradePoint: 2.4 }
  ]);
  
  const [additionalInfo, setAdditionalInfo] = useState({
    extraActivities: '',
    totalGPA: '2.15',
    remarks: 'Satisfactory',
    attendance: '182',
    issueDate: '2076/10/10'
  });

  const [isEditing, setIsEditing] = useState(true);

  // Load students from backend on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('/api/students');
      const data = await response.json();
      if (data.success) {
        setStudents(data.students);
        if (data.students.length > 0) {
          loadStudentData(data.students[0]);
        }
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const loadStudentData = (student) => {
    setSchoolInfo(student.schoolInfo || schoolInfo);
    setExamInfo(student.examInfo || examInfo);
    setStudentInfo(student.studentInfo || studentInfo);
    setSubjects(student.subjects || subjects);
    setAdditionalInfo(student.additionalInfo || additionalInfo);
  };

  const saveCurrentStudent = () => {
    const studentData = {
      schoolInfo,
      examInfo,
      studentInfo,
      subjects,
      additionalInfo,
      _id: isAddingNew ? null : students[selectedStudentIndex]?._id
    };

    return studentData;
  };

  const addNewStudent = () => {
    // Save current student before creating new one
    if (students.length > 0 && !isAddingNew) {
      const currentStudent = saveCurrentStudent();
      // Update the students list with the current student data
      const updatedStudents = [...students];
      updatedStudents[selectedStudentIndex] = currentStudent;
      setStudents(updatedStudents);
    }

    // Reset form for new student
    setStudentInfo({
      name: '',
      batch: '',
      class: '',
      rollNo: '',
      section: ''
    });
    setSubjects([{ sn: 1, name: '', theoryGrade: '', practicalGrade: '', finalGrade: '', gradePoint: 0 }]);
    setAdditionalInfo({
      extraActivities: '',
      totalGPA: '0.00',
      remarks: '',
      attendance: '',
      issueDate: ''
    });
    
    setIsAddingNew(true);
    setSelectedStudentIndex(-1); // -1 indicates new student
  };

  const selectStudent = (index) => {
    // Save current student before switching
    if (isAddingNew) {
      const newStudent = saveCurrentStudent();
      // Add to students list temporarily (not saved to DB yet)
      setStudents([...students, newStudent]);
      setSelectedStudentIndex(students.length);
      setIsAddingNew(false);
    } else if (selectedStudentIndex !== index) {
      const currentStudent = saveCurrentStudent();
      // Update the students list with the current student data
      const updatedStudents = [...students];
      updatedStudents[selectedStudentIndex] = currentStudent;
      setStudents(updatedStudents);
      
      // Load the selected student
      setSelectedStudentIndex(index);
      loadStudentData(students[index]);
    }
  };

  const deleteStudent = async (index) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const studentId = students[index]._id;
        if (studentId) {
          const response = await fetch(`/api/students/${studentId}`, {
            method: 'DELETE'
          });
          const data = await response.json();
          if (!data.success) {
            alert('Error deleting student');
            return;
          }
        }
        
        // Remove from local state
        const updatedStudents = students.filter((_, i) => i !== index);
        setStudents(updatedStudents);
        
        if (updatedStudents.length > 0) {
          // Select the first student if available
          setSelectedStudentIndex(0);
          loadStudentData(updatedStudents[0]);
        } else {
          // Reset form if no students left
          addNewStudent();
        }
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Error deleting student');
      }
    }
  };

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { sn: subjects.length + 1, name: '', theoryGrade: '', practicalGrade: '', finalGrade: '', gradePoint: 0 }
    ]);
  };

  const removeSubject = (index) => {
    const newSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(newSubjects.map((subject, i) => ({ ...subject, sn: i + 1 })));
  };

  const updateSubject = (index, field, value) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  const calculateGPA = () => {
    const totalPoints = subjects.reduce((sum, subject) => sum + (parseFloat(subject.gradePoint) || 0), 0);
    const gpa = subjects.length > 0 ? (totalPoints / subjects.length).toFixed(2) : '0.00';
    setAdditionalInfo({ ...additionalInfo, totalGPA: gpa });
  };

  const saveToDatabase = async () => {
    try {
      const marksheetData = saveCurrentStudent();
      
      const url = isAddingNew ? '/api/students' : `/api/students/${marksheetData._id}`;
      const method = isAddingNew ? 'POST' : 'PUT';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(marksheetData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Marksheet saved successfully!');
        // Refresh students list
        fetchStudents();
        setIsAddingNew(false);
        
        // If it was a new student, update the selected index
        if (isAddingNew) {
          setSelectedStudentIndex(students.length);
        }
      } else {
        alert('Error saving marksheet: ' + data.message);
      }
    } catch (error) {
      console.error('Error saving marksheet:', error);
      alert('Error saving marksheet. Please try again.');
    }
  };

  const printMarksheet = () => {
    setIsEditing(false);
    setTimeout(() => {
      window.print();
      setIsEditing(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 bg-[#10B981] text-white">
          <h1 className="text-2xl font-bold">Marksheet Generator</h1>
          <p className="mt-2">Create professional marksheets for your school</p>
        </div>
        
        <div className="flex">
          {/* Student List Sidebar */}
          <div className="w-1/4 bg-gray-100 p-4 border-r border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Students</h2>
              <button
                onClick={addNewStudent}
                className="flex items-center px-3 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#0da271] text-sm"
              >
                <FiUserPlus className="mr-1" /> New
              </button>
            </div>
            
            <div className="space-y-2">
              {students.map((student, index) => (
                <div 
                  key={index} 
                  className={`p-3 rounded-md cursor-pointer flex justify-between items-center ${
                    selectedStudentIndex === index ? 'bg-[#10B981] text-white' : 'bg-white hover:bg-gray-50'
                  }`}
                  onClick={() => selectStudent(index)}
                >
                  <div>
                    <p className="font-medium">{student.studentInfo.name}</p>
                    <p className="text-sm">Class: {student.studentInfo.class}, Roll: {student.studentInfo.rollNo}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteStudent(index);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
              
              {isAddingNew && (
                <div className="p-3 rounded-md bg-blue-100 border border-blue-300">
                  <p className="font-medium">New Student</p>
                  <p className="text-sm">Editing in progress...</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Marksheet Form */}
          <div className="w-3/4 p-6">
            {isEditing ? (
              <div className="space-y-6">
                {/* School and Exam Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">School Information</h2>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
                        <input
                          type="text"
                          value={schoolInfo.name}
                          onChange={(e) => setSchoolInfo({...schoolInfo, name: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                        <input
                          type="text"
                          value={schoolInfo.address}
                          onChange={(e) => setSchoolInfo({...schoolInfo, address: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
                          <input
                            type="text"
                            value={schoolInfo.tel}
                            onChange={(e) => setSchoolInfo({...schoolInfo, tel: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                          <input
                            type="email"
                            value={schoolInfo.email}
                            onChange={(e) => setSchoolInfo({...schoolInfo, email: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Exam Information</h2>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Exam Name</label>
                        <input
                          type="text"
                          value={examInfo.examName}
                          onChange={(e) => setExamInfo({...examInfo, examName: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                        <input
                          type="text"
                          value={examInfo.year}
                          onChange={(e) => setExamInfo({...examInfo, year: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Student Information */}
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Student Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                      <input
                        type="text"
                        value={studentInfo.name}
                        onChange={(e) => setStudentInfo({...studentInfo, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Batch</label>
                      <input
                        type="text"
                        value={studentInfo.batch}
                        onChange={(e) => setStudentInfo({...studentInfo, batch: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                      <input
                        type="text"
                        value={studentInfo.class}
                        onChange={(e) => setStudentInfo({...studentInfo, class: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Roll No.</label>
                      <input
                        type="text"
                        value={studentInfo.rollNo}
                        onChange={(e) => setStudentInfo({...studentInfo, rollNo: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                      <input
                        type="text"
                        value={studentInfo.section}
                        onChange={(e) => setStudentInfo({...studentInfo, section: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                  </div>
                </div>

                {/* Subjects & Grades */}
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-gray-800">Subjects & Grades</h2>
                    <button
                      onClick={addSubject}
                      className="flex items-center px-3 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#0da271]"
                    >
                      <FiPlus className="mr-1" /> Add Subject
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">S.N.</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Theory Grade</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Practical Grade</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final Grade</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade Point</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {subjects.map((subject, index) => (
                          <tr key={index}>
                            <td className="px-4 py-3 whitespace-nowrap">{subject.sn}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <input
                                type="text"
                                value={subject.name}
                                onChange={(e) => updateSubject(index, 'name', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
                              />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <select
                                value={subject.theoryGrade}
                                onChange={(e) => updateSubject(index, 'theoryGrade', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
                              >
                                <option value="">Select</option>
                                <option value="A+">A+</option>
                                <option value="A">A</option>
                                <option value="B+">B+</option>
                                <option value="B">B</option>
                                <option value="C+">C+</option>
                                <option value="C">C</option>
                                <option value="D+">D+</option>
                                <option value="D">D</option>
                                <option value="E">E</option>
                              </select>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <select
                                value={subject.practicalGrade}
                                onChange={(e) => updateSubject(index, 'practicalGrade', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
                              >
                                <option value="">Select</option>
                                <option value="A+">A+</option>
                                <option value="A">A</option>
                                <option value="B+">B+</option>
                                <option value="B">B</option>
                                <option value="C+">C+</option>
                                <option value="C">C</option>
                                <option value="D+">D+</option>
                                <option value="D">D</option>
                                <option value="E">E</option>
                              </select>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <select
                                value={subject.finalGrade}
                                onChange={(e) => updateSubject(index, 'finalGrade', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
                              >
                                <option value="">Select</option>
                                <option value="A+">A+</option>
                                <option value="A">A</option>
                                <option value="B+">B+</option>
                                <option value="B">B</option>
                                <option value="C+">C+</option>
                                <option value="C">C</option>
                                <option value="D+">D+</option>
                                <option value="D">D</option>
                                <option value="E">E</option>
                              </select>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="4"
                                value={subject.gradePoint}
                                onChange={(e) => updateSubject(index, 'gradePoint', parseFloat(e.target.value))}
                                className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
                              />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <button
                                onClick={() => removeSubject(index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <FiTrash2 />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={calculateGPA}
                      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                    >
                      Calculate GPA
                    </button>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Additional Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Extra Activities</label>
                      <textarea
                        value={additionalInfo.extraActivities}
                        onChange={(e) => setAdditionalInfo({...additionalInfo, extraActivities: e.target.value})}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Total GPA</label>
                        <input
                          type="text"
                          value={additionalInfo.totalGPA}
                          onChange={(e) => setAdditionalInfo({...additionalInfo, totalGPA: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                        <input
                          type="text"
                          value={additionalInfo.remarks}
                          onChange={(e) => setAdditionalInfo({...additionalInfo, remarks: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Attendance</label>
                          <input
                            type="text"
                            value={additionalInfo.attendance}
                            onChange={(e) => setAdditionalInfo({...additionalInfo, attendance: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
                          <input
                            type="text"
                            value={additionalInfo.issueDate}
                            onChange={(e) => setAdditionalInfo({...additionalInfo, issueDate: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-4">
                  <button
                    onClick={printMarksheet}
                    className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                  >
                    <FiPrinter className="mr-2" /> Print
                  </button>
                  <button
                    onClick={saveToDatabase}
                    className="flex items-center px-4 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#0da271]"
                  >
                    <FiSave className="mr-2" /> {isAddingNew ? 'Save New Student' : 'Update Student'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="marksheet-print bg-white p-8">
                {/* Print view content */}
                <div className="text-center mb-6">
                  <h1 className="text-xl font-bold uppercase">{schoolInfo.name}</h1>
                  <p>{schoolInfo.address}</p>
                  <p>Tel: {schoolInfo.tel} E-mail: {schoolInfo.email}</p>
                </div>
                
                <div className="text-center mb-6">
                  <h2 className="text-lg font-bold uppercase">{examInfo.examName} - {examInfo.year}</h2>
                  <h3 className="text-md font-bold">GRADE - SHEET</h3>
                </div>
                
                {/* Student Info */}
                <div className="mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p><span className="font-semibold">Student Name :</span> {studentInfo.name}</p>
                      <p><span className="font-semibold">Batch :</span> {studentInfo.batch}</p>
                    </div>
                    <div>
                      <p><span className="font-semibold">Class :</span> {studentInfo.class}</p>
                      <p><span className="font-semibold">Roll No. :</span> {studentInfo.rollNo}</p>
                      <p><span className="font-semibold">Section :</span> {studentInfo.section}</p>
                    </div>
                  </div>
                </div>
                
                {/* Subjects Table */}
                <div className="mb-6 overflow-x-auto">
                  <table className="min-w-full border border-gray-800">
                    <thead>
                      <tr>
                        <th className="border border-gray-800 px-3 py-2">S.N.</th>
                        <th className="border border-gray-800 px-3 py-2">SUBJECTS</th>
                        <th className="border border-gray-800 px-3 py-2" colSpan="2">OBTAINED GRADE</th>
                        <th className="border border-gray-800 px-3 py-2">FINAL GRADE</th>
                        <th className="border border-gray-800 px-3 py-2">GRADE POINT</th>
                      </tr>
                      <tr>
                        <th></th>
                        <th></th>
                        <th className="border border-gray-800 px-3 py-2">TH</th>
                        <th className="border border-gray-800 px-3 py-2">PR</th>
                        <th></th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {subjects.map((subject, index) => (
                        <tr key={index}>
                          <td className="border border-gray-800 px-3 py-2 text-center">{subject.sn}</td>
                          <td className="border border-gray-800 px-3 py-2">{subject.name}</td>
                          <td className="border border-gray-800 px-3 py-2 text-center">{subject.theoryGrade}</td>
                          <td className="border border-gray-800 px-3 py-2 text-center">{subject.practicalGrade}</td>
                          <td className="border border-gray-800 px-3 py-2 text-center">{subject.finalGrade}</td>
                          <td className="border border-gray-800 px-3 py-2 text-center">{subject.gradePoint}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Additional Info */}
                <div className="mb-6">
                  <p><span className="font-semibold">Extra Activities:</span> {additionalInfo.extraActivities}</p>
                  <p><span className="font-semibold">Total GPA Obtained:</span> {additionalInfo.totalGPA}</p>
                  <p><span className="font-semibold">Remarks:</span> {additionalInfo.remarks}</p>
                  <p><span className="font-semibold">Attendance :</span> {additionalInfo.attendance}</p>
                  <p><span className="font-semibold">Issue Date :</span> {additionalInfo.issueDate}</p>
                </div>
                
                {/* Grade Scale Table */}
                <div className="mb-6 overflow-x-auto">
                  <table className="min-w-full border border-gray-800">
                    <thead>
                      <tr>
                        <th className="border border-gray-800 px-3 py-2" colSpan="3">Marks and Grade Points</th>
                        <th className="border border-gray-800 px-3 py-2" colSpan="3">Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">90 to 100</td>
                        <td className="border border-gray-800 px-3 py-2">A+</td>
                        <td className="border border-gray-800 px-3 py-2">4.0</td>
                        <td className="border border-gray-800 px-3 py-2">Outstanding</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">80 to below 90</td>
                        <td className="border border-gray-800 px-3 py-2">A</td>
                        <td className="border border-gray-800 px-3 py-2">3.6</td>
                        <td className="border border-gray-800 px-3 py-2">Excellent</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">70 to below 80</td>
                        <td className="border border-gray-800 px-3 py-2">B+</td>
                        <td className="border border-gray-800 px-3 py-2">3.2</td>
                        <td className="border border-gray-800 px-3 py-2">Very Good</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">60 to below 70</td>
                        <td className="border border-gray-800 px-3 py-2">B</td>
                        <td className="border border-gray-800 px-3 py-2">2.8</td>
                        <td className="border border-gray-800 px-3 py-2">Good</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">50 to below 60</td>
                        <td className="border border-gray-800 px-3 py-2">C+</td>
                        <td className="border border-gray-800 px-3 py-2">2.4</td>
                        <td className="border border-gray-800 px-3 py-2">Satisfactory</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">40 to below 50</td>
                        <td className="border border-gray-800 px-3 py-2">C</td>
                        <td className="border border-gray-800 px-3 py-2">2.0</td>
                        <td className="border border-gray-800 px-3 py-2">Acceptable</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">30 to below 40</td>
                        <td className="border border-gray-800 px-3 py-2">D+</td>
                        <td className="border border-gray-800 px-3 py-2">1.6</td>
                        <td className="border border-gray-800 px-3 py-2">Partly Acceptable</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">20 to below 30</td>
                        <td className="border border-gray-800 px-3 py-2">D</td>
                        <td className="border border-gray-800 px-3 py-2">1.2</td>
                        <td className="border border-gray-800 px-3 py-2">Insufficient</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-800 px-3 py-2">0 to below 20</td>
                        <td className="border border-gray-800 px-3 py-2">E</td>
                        <td className="border border-gray-800 px-3 py-2">0.8</td>
                        <td className="border border-gray-800 px-3 py-2">Very Insufficient</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="mt-2 text-sm">TH - Theory, PR - Practical, @ -Absent</p>
                </div>
                
                {/* Signatures */}
                <div className="flex justify-between mt-10">
                  <div>
                    <p>Class Teacher</p>
                  </div>
                  <div className="text-center">
                    <p>School Seal</p>
                  </div>
                  <div>
                    <p>Principal</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marksheet;