// import AttendanceTable from '../components/AttendanceTable';

// const Attendance = () => {
//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h2 className="text-2xl font-bold text-[#111827]">Attendance</h2>
//           <p className="text-sm text-[#6B7280]">Manage and track student attendance</p>
//         </div>
//         <div className="flex space-x-3">
//           <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
//             Export
//           </button>
//           <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center">
//             <span className="material-icons-outlined mr-1 text-sm">Add</span>
          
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
//               <label className="block text-sm font-medium text-[#374151] mb-1">Date</label>
//               <input 
//                 type="date" 
//                 className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//               />
//             </div>
//           </div>
//           <div className="relative w-full md:w-64">
//             <input 
//               type="text" 
//               placeholder="Search students..." 
//               className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//             />
         
//           </div>
//         </div>
        
//         <AttendanceTable />
//       </div>
//     </div>
//   );
// };

// export default Attendance;


import { useState } from 'react';
import AttendanceTable from '../components/AttendanceTable';

const Attendance = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [selectedDate, setSelectedDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample attendance data for export
  const attendanceData = [
    { id: 1, name: 'John Doe', rollNo: '101', status: 'Present', date: '2023-05-01' },
    { id: 2, name: 'Jane Smith', rollNo: '102', status: 'Absent', date: '2023-05-01' },
    // ... more records
  ];

  const handleExport = () => {
    // Placeholder for export functionality
    console.log('Exporting attendance data:', {
      class: selectedClass,
      date: selectedDate,
      data: attendanceData
    });
    alert('Export would generate Excel/Word/PDF files with attendance records:\n\nStudent, Roll No, Status, Date');
  };

  const handleAddAttendance = () => {
    // In a real app, you would handle form submission here
    console.log('Adding new attendance record');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 relative">
      {/* Main Content */}
      <div className={`${showAddModal ? 'blur-sm' : ''}`}>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#111827]">Attendance</h2>
            <p className="text-sm text-[#6B7280]">Manage and track student attendance</p>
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
              
              Add Record
            </button>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm mt-6 mb-20">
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
                <label className="block text-sm font-medium text-[#374151] mb-1">Date</label>
                <input 
                  type="date" 
                  className="w-full pl-3 pr-10 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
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
          
          <AttendanceTable 
            classFilter={selectedClass} 
            dateFilter={selectedDate} 
            searchQuery={searchQuery} 
          />
        </div>
      </div>

      {/* Add Attendance Modal */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add Attendance Record</h3>
              <button 
                onClick={() => setShowAddModal(false)} 
                className="text-[#6B7280] hover:text-[#111827]"
              >
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Class</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="">Select Class</option>
                  <option value="10A">Grade 10 - A</option>
                  <option value="9B">Grade 9 - B</option>
                  <option value="11C">Grade 11 - C</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Date</label>
                <input 
                  type="date" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Student</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="">Select Student</option>
                  <option value="101">John Doe (101)</option>
                  <option value="102">Jane Smith (102)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Status</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                  <option value="Excused">Excused</option>
                </select>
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
                onClick={handleAddAttendance}
                className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
              >
                Add Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;