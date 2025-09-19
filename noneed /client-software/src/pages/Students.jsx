// import StudentTable from '../components/StudentTable';

// const Students = () => {
//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h2 className="text-2xl font-bold text-[#111827]">Students</h2>
//           <p className="text-sm text-[#6B7280]">Manage all student records</p>
//         </div>
//         <div className="flex space-x-3">
//           <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
//             Export
//           </button>
//           <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center">
//             <span className="material-icons-outlined mr-1 text-sm">add</span>
//             Add Student
//           </button>
//         </div>
//       </div>
      
//       <div className="bg-white p-6 rounded-xl shadow-sm">
//         <div className="mb-6 flex justify-between items-center">
//           <div className="relative w-64">
//             <input 
//               type="text" 
//               placeholder="Search students..." 
//               className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//             />
//             {/* <span className="material-icons-outlined absolute left-3 top-2 text-[#6B7280]">search</span> */}
//           </div>
//           <div className="flex space-x-2">
//             <button className="p-2 border border-[#E5E7EB] rounded-lg">
//               <span className="material-icons-outlined text-[#6B7280]">filter_list</span>
//             </button>
//             <button className="p-2 border border-[#E5E7EB] rounded-lg">
//               <span className="material-icons-outlined text-[#6B7280]">sort</span>
//             </button>
//           </div>
//         </div>
        
//         <StudentTable />
//       </div>
//     </div>
//   );
// };

// export default Students;



// import { useState } from 'react';
// import StudentTable from '../components/StudentTable';

// const Students = () => {
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');

//   // Sample student data for export
//   const studentData = [
//     { id: 1, name: 'John Doe', rollNo: '101', class: '10A', attendance: '95%' },
//     { id: 2, name: 'Jane Smith', rollNo: '102', class: '10A', attendance: '98%' },
//     // ... more students
//   ];

//   const handleExport = () => {
//     // Placeholder for export functionality
//     console.log('Exporting student data:', studentData);
//     alert('Export would generate Excel/Word/PDF files with student records:\n\nName, Roll No, Class, Attendance');
//   };

//   const handleAddStudent = () => {
//     // In a real app, you would handle form submission here
//     console.log('Adding new student');
//     setShowAddModal(false);
//   };

//   return (
//     <div className="space-y-6 relative ">
//       {/* Main Content */}
//       <div className={`${showAddModal ? 'blur-sm' : ''}`}>
//         <div className="flex justify-between items-center mb-6">
//           <div>
//             <h2 className="text-2xl font-bold text-[#111827]">Students</h2>
//             <p className="text-sm text-[#6B7280]">Manage all student records</p>
//           </div>
//           <div className="flex space-x-3">
//             <button 
//               className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium"
//               onClick={handleExport}
//             >
//               Export
//             </button>
//             <button 
//               className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center"
//               onClick={() => setShowAddModal(true)}
//             >
            
//               Add Student
//             </button>
//           </div>
//         </div>
        
//         <div className="bg-white p-6 rounded-xl shadow-sm ">
//           <div className="mb-6 flex justify-between items-center">
//             <div className="relative w-64">
//               <input 
//                 type="text" 
//                 placeholder="Search students..." 
//                 className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
            
//             </div>
//             <div className="flex space-x-2">
//               <button className="p-2 border border-[#E5E7EB] rounded-lg">
//                 <span className="material-icons-outlined text-[#6B7280]">filter_list</span>
//               </button>
//               <button className="p-2 border border-[#E5E7EB] rounded-lg">
//                 <span className="material-icons-outlined text-[#6B7280]">sort</span>
//               </button>
//             </div>
//           </div>
          
//           <StudentTable searchQuery={searchQuery} />
//         </div>
//       </div>

//       {/* Add Student Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-lg font-medium text-[#111827]">Add New Student</h3>
//               <button 
//                 onClick={() => setShowAddModal(false)} 
//                 className="text-[#6B7280] hover:text-[#111827]"
//               >
//                 <span className="material-icons-outlined">close</span>
//               </button>
//             </div>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] mb-1">Full Name</label>
//                 <input 
//                   type="text" 
//                   className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                   placeholder="Enter student's full name"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] mb-1">Roll Number</label>
//                 <input 
//                   type="text" 
//                   className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                   placeholder="Enter roll number"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] mb-1">Class/Grade</label>
//                 <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
//                   <option value="">Select class</option>
//                   <option value="10A">10A</option>
//                   <option value="10B">10B</option>
//                   <option value="11A">11A</option>
//                   <option value="11B">11B</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] mb-1">Contact Number</label>
//                 <input 
//                   type="tel" 
//                   className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                   placeholder="Enter contact number"
//                 />
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end space-x-3">
//               <button 
//                 onClick={() => setShowAddModal(false)}
//                 className="px-4 py-2 border border-[#E5E7EB] text-[#374151] rounded-md text-sm font-medium"
//               >
//                 Cancel
//               </button>
//               <button 
//                 onClick={handleAddStudent}
//                 className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
//               >
//                 Add Student
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Students;










import { useState } from 'react';
import StudentTable from '../components/StudentTable';

const Students = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sample student data for export
  const studentData = [
    { id: 1, name: 'John Doe', rollNo: '101', class: '10A', attendance: '95%' },
    { id: 2, name: 'Jane Smith', rollNo: '102', class: '10A', attendance: '98%' },
    // ... more students
  ];

  const handleExport = () => {
    // Placeholder for export functionality
    console.log('Exporting student data:', studentData);
    alert('Export would generate Excel/Word/PDF files with student records:\n\nName, Roll No, Class, Attendance');
  };

  const handleAddStudent = (studentData) => {
    // In a real app, you would handle form submission here
    console.log('Adding new student:', studentData);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 relative">
      {/* Main Content */}
      <div className={`${showAddModal ? 'blur-sm' : ''}`}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#111827]">Students</h2>
            <p className="text-sm text-[#6B7280]">Manage all student records</p>
          </div>
          <div className="flex space-x-3">
            <button 
              className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium"
              onClick={handleExport}
            >
              Export
            </button>
            <button 
              className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center"
              onClick={() => setShowAddModal(true)}
            >
              Add Student
            </button>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="mb-6 flex justify-between items-center">
            <div className="relative w-64">
              <input 
                type="text" 
                placeholder="Search students..." 
                className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
         
            </div>
            <div className="flex space-x-2">
              <button className="p-2 border border-[#E5E7EB] rounded-lg">
                <span className="material-icons-outlined text-[#6B7280]">filter_list</span>
              </button>
              <button className="p-2 border border-[#E5E7EB] rounded-lg">
                <span className="material-icons-outlined text-[#6B7280]">sort</span>
              </button>
            </div>
          </div>
          
          <StudentTable searchQuery={searchQuery} />
        </div>
      </div>

      {/* Enhanced Add Student Modal */}
      {showAddModal && (
        <AddStudentModal onClose={() => setShowAddModal(false)} onSave={handleAddStudent} />
      )}
    </div>
  );
};

// Enhanced Add Student Modal Component
const AddStudentModal = ({ onClose, onSave }) => {
  const [studentData, setStudentData] = useState({
    name: '',
    rollNo: '',
    class: '',
    contact: '',
    subjects: []
  });

  const [currentSubject, setCurrentSubject] = useState({
    name: '',
    grade: '',
    teacher: ''
  });

  const handleAddSubject = () => {
    if (currentSubject.name && currentSubject.grade) {
      setStudentData({
        ...studentData,
        subjects: [...studentData.subjects, currentSubject]
      });
      setCurrentSubject({ name: '', grade: '', teacher: '' });
    }
  };

  const handleRemoveSubject = (index) => {
    const newSubjects = studentData.subjects.filter((_, i) => i !== index);
    setStudentData({ ...studentData, subjects: newSubjects });
  };

  const handleSubmit = () => {
    onSave(studentData);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-[#111827]">Add New Student</h3>
          <button onClick={onClose} className="text-[#6B7280] hover:text-[#111827]">
            <span className="material-icons-outlined">close</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-1">Full Name</label>
            <input 
              type="text" 
              value={studentData.name}
              onChange={(e) => setStudentData({...studentData, name: e.target.value})}
              className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              placeholder="Enter student's full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-1">Roll Number</label>
            <input 
              type="text" 
              value={studentData.rollNo}
              onChange={(e) => setStudentData({...studentData, rollNo: e.target.value})}
              className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              placeholder="Enter roll number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-1">Class</label>
            <select 
              value={studentData.class}
              onChange={(e) => setStudentData({...studentData, class: e.target.value})}
              className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
            >
              <option value="">Select class</option>
              <option value="8">Grade 8</option>
              <option value="9">Grade 9</option>
              <option value="10">Grade 10</option>
              <option value="11">Grade 11</option>
              <option value="12">Grade 12</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-1">Contact Number</label>
            <input 
              type="tel" 
              value={studentData.contact}
              onChange={(e) => setStudentData({...studentData, contact: e.target.value})}
              className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              placeholder="Enter contact number"
            />
          </div>
        </div>

        {/* Subjects Section */}
        <div className="mb-4">
          <h4 className="text-md font-medium text-[#374151] mb-2">Subjects</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
            <input 
              type="text" 
              value={currentSubject.name}
              onChange={(e) => setCurrentSubject({...currentSubject, name: e.target.value})}
              className="px-2 py-1 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
              placeholder="Subject name"
            />
            <select 
              value={currentSubject.grade}
              onChange={(e) => setCurrentSubject({...currentSubject, grade: e.target.value})}
              className="px-2 py-1 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
            >
              <option value="">Select grade</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
              <option value="A+">A+</option>
              <option value="B+">B+</option>
              <option value="C+">C+</option>
              <option value="D+">D+</option>
              <option value="E">E</option>
            </select>
            <input 
              type="text" 
              value={currentSubject.teacher}
              onChange={(e) => setCurrentSubject({...currentSubject, teacher: e.target.value})}
              className="px-2 py-1 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-1 focus:ring-[#10B981]"
              placeholder="Teacher"
            />
          </div>
          <button 
            onClick={handleAddSubject}
            className="px-3 py-1 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-600"
          >
            Add Subject
          </button>
        </div>

        {/* Subjects List */}
        {studentData.subjects.length > 0 && (
          <div className="mb-4">
            <h5 className="text-sm font-medium text-[#374151] mb-2">Added Subjects:</h5>
            <div className="space-y-1">
              {studentData.subjects.map((subject, index) => (
                <div key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                  <span className="text-sm">{subject.name} - {subject.grade} ({subject.teacher})</span>
                  <button 
                    onClick={() => handleRemoveSubject(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <span className="material-icons-outlined text-sm">delete</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end space-x-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 border border-[#E5E7EB] text-[#374151] rounded-md text-sm font-medium hover:bg-gray-50"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium hover:bg-[#0da271]"
          >
            Add Student
          </button>
        </div>
      </div>
    </div>
  );
};

export default Students;