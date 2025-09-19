// import TeacherTable from '../components/TeacherTable';

// const Teachers = () => {
//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h2 className="text-2xl font-bold text-[#111827]">Teachers</h2>
//           <p className="text-sm text-[#6B7280]">Manage all teacher records</p>
//         </div>
//         <div className="flex space-x-3">
//           <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
//             Export
//           </button>
//           <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center">
//             <span className="material-icons-outlined mr-1 text-sm">add</span>
//             Add Teacher
//           </button>
//         </div>
//       </div>
      
//       <div className="bg-white p-6 rounded-xl shadow-sm">
//         <div className="mb-6 flex justify-between items-center">
//           <div className="relative w-64">
//             <input 
//               type="text" 
//               placeholder="Search teachers..." 
//               className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//             />
//             <span className="material-icons-outlined absolute left-3 top-2 text-[#6B7280]">search</span>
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
        
//         <TeacherTable />
//       </div>
//     </div>
//   );
// };

// export default Teachers;


import { useState } from 'react';
import TeacherTable from '../components/TeacherTable';

const Teachers = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sample teacher data for export
  const teacherData = [
    { id: 1, name: 'Mr. Johnson', subject: 'Mathematics', classes: '10A, 11B', email: 'johnson@school.edu' },
    { id: 2, name: 'Ms. Williams', subject: 'Science', classes: '9C, 10B', email: 'williams@school.edu' },
    // ... more teachers
  ];

  const handleExport = () => {
    // Placeholder for export functionality
    console.log('Exporting teacher data:', teacherData);
    alert('Export would generate Excel/Word/PDF files with teacher records:\n\nName, Subject, Classes, Email');
  };

  const handleAddTeacher = () => {
    // In a real app, you would handle form submission here
    console.log('Adding new teacher');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 relative">
      {/* Main Content */}
      <div className={`${showAddModal ? 'blur-sm' : ''}`}>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#111827]">Teachers</h2>
            <p className="text-sm text-[#6B7280]">Manage all teacher records</p>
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
           
              Add Teacher
            </button>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm mt-6">
          <div className="mb-6 flex justify-between items-center">
            <div className="relative w-64">
              <input 
                type="text" 
                placeholder="Search teachers..." 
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
          
          <TeacherTable searchQuery={searchQuery} />
        </div>
      </div>

      {/* Add Teacher Modal */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add New Teacher</h3>
              <button 
                onClick={() => setShowAddModal(false)} 
                className="text-[#6B7280] hover:text-[#111827]"
              >
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter teacher's full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Subject</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter subject"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Classes</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter classes (comma separated)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Contact Number</label>
                <input 
                  type="tel" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter contact number"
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
                onClick={handleAddTeacher}
                className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
              >
                Add Teacher
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teachers;