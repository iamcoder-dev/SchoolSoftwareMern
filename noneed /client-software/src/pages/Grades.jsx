// import GradeTable from '../components/GradeTable';

// const Grades = () => {
//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h2 className="text-2xl font-bold text-[#111827]">Grades</h2>
//           <p className="text-sm text-[#6B7280]">Manage student grades and performance</p>
//         </div>
//         <div className="flex space-x-3">
//           <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
//             Export
//           </button>
//           <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center">
//             <span className="material-icons-outlined mr-1 text-sm">add</span>
//             Add Grades
//           </button>
//         </div>
//       </div>
      
//       <div className="bg-white p-6 rounded-xl shadow-sm">
//         <div className="mb-6 flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
//           <div className="flex space-x-4">
//             <div>
//               <label className="block text-sm font-medium text-[#374151] mb-1">Class</label>
//               <select className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent">
//                 <option>All Classes</option>
//                 <option>Grade 10 - A</option>
//                 <option>Grade 9 - B</option>
//                 <option>Grade 11 - C</option>
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-[#374151] mb-1">Subject</label>
//               <select className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent">
//                 <option>All Subjects</option>
//                 <option>Mathematics</option>
//                 <option>English</option>
//                 <option>Science</option>
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-[#374151] mb-1">Term</label>
//               <select className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent">
//                 <option>Term 1</option>
//                 <option>Term 2</option>
//                 <option>Term 3</option>
//               </select>
//             </div>
//           </div>
//           <div className="relative w-full md:w-64">
//             <input 
//               type="text" 
//               placeholder="Search students..." 
//               className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//             />
//             <span className="material-icons-outlined absolute left-3 top-2 text-[#6B7280]">search</span>
//           </div>
//         </div>
        
//         <GradeTable />
//       </div>
//     </div>
//   );
// };

// export default Grades;


import { useState } from 'react';
import GradeTable from '../components/GradeTable';

const Grades = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [selectedTerm, setSelectedTerm] = useState('Term 1');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample grade data for export
  const gradeData = [
    { id: 1, name: 'John Doe', rollNo: '101', subject: 'Mathematics', grade: 'A', term: 'Term 1' },
    { id: 2, name: 'Jane Smith', rollNo: '102', subject: 'English', grade: 'B+', term: 'Term 1' },
    // ... more records
  ];

  const handleExport = () => {
    // Placeholder for export functionality
    console.log('Exporting grade data:', {
      class: selectedClass,
      subject: selectedSubject,
      term: selectedTerm,
      data: gradeData
    });
    alert('Export would generate Excel/Word/PDF files with grade records:\n\nStudent, Subject, Grade, Term');
  };

  const handleAddGrade = () => {
    // In a real app, you would handle form submission here
    console.log('Adding new grade record');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 relative">
      {/* Main Content */}
      <div className={`${showAddModal ? 'blur-sm' : ''}`}>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#111827]">Grades</h2>
            <p className="text-sm text-[#6B7280]">Manage student grades and performance</p>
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
            
              Add Grades
            </button>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm mt-6 mb-15">
          <div className="mb-6 flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
            <div className="flex space-x-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Class</label>
                <select 
                  className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                >
                  <option>All Classes</option>
                  <option>Grade 10 - A</option>
                  <option>Grade 9 - B</option>
                  <option>Grade 11 - C</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Subject</label>
                <select 
                  className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                >
                  <option>All Subjects</option>
                  <option>Mathematics</option>
                  <option>English</option>
                  <option>Science</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Term</label>
                <select 
                  className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={selectedTerm}
                  onChange={(e) => setSelectedTerm(e.target.value)}
                >
                  <option>Term 1</option>
                  <option>Term 2</option>
                  <option>Term 3</option>
                </select>
              </div>
            </div>
            <div className="relative w-full md:w-64">
              <input 
                type="text" 
                placeholder="Search students..." 
                className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
          
            </div>
          </div>
          
          <GradeTable 
            classFilter={selectedClass}
            subjectFilter={selectedSubject}
            termFilter={selectedTerm}
            searchQuery={searchQuery}
          />
        </div>
      </div>

      {/* Add Grade Modal */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add Grade Record</h3>
              <button 
                onClick={() => setShowAddModal(false)} 
                className="text-[#6B7280] hover:text-[#111827]"
              >
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Student</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="">Select Student</option>
                  <option value="101">John Doe (101)</option>
                  <option value="102">Jane Smith (102)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Subject</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="">Select Subject</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="English">English</option>
                  <option value="Science">Science</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Term</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="Term 1">Term 1</option>
                  <option value="Term 2">Term 2</option>
                  <option value="Term 3">Term 3</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Grade</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="A">A</option>
                  <option value="B+">B+</option>
                  <option value="B">B</option>
                  <option value="C+">C+</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                  <option value="F">F</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Remarks</label>
                <textarea 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  rows="3"
                  placeholder="Additional comments..."
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-[#E5E7EB] text-[#374151] rounded-md text-sm font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddGrade}
                className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
              >
                Add Grade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Grades;
