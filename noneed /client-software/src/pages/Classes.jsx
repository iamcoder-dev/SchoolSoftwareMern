// import ClassCard from '../components/ClassCard';

// const Classes = () => {
//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h2 className="text-2xl font-bold text-[#111827]">Classes</h2>
//           <p className="text-sm text-[#6B7280]">Manage all class sections</p>
//         </div>
//         <div className="flex space-x-3">
//           <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
//             Export
//           </button>
//           <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center">
//             <span className="material-icons-outlined mr-1 text-sm">add</span>
//             Add Class
//           </button>
//         </div>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         <ClassCard 
//           name="Grade 10 - Section A" 
//           teacher="Dr. Roshni Karki" 
//           students={32} 
//           subjects={5}
//         />
//         <ClassCard 
//           name="Grade 9 - Section B" 
//           teacher="Ms. Muskan Shah" 
//           students={28} 
//           subjects={6}
//         />
//         <ClassCard 
//           name="Grade 11 - Section C" 
//           teacher="Mr. David Khadka" 
//           students={30} 
//           subjects={5}
//         />
//         <ClassCard 
//           name="Grade 8 - Section A" 
//           teacher="Mrs. Sarah Sing Tahkuri" 
//           students={35} 
//           subjects={6}
//         />
//         <ClassCard 
//           name="Grade 12 - Section A" 
//           teacher="Dr. Roshan KAtuwal" 
//           students={25} 
//           subjects={4}
//         />
//       </div>
//     </div>
//   );
// };

// export default Classes;


import { useState } from 'react';
import ClassCard from '../components/ClassCard';

const Classes = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [classes, setClasses] = useState([
    { id: 1, name: "Grade 10 - Section A", teacher: "Dr. Roshni Karki", students: 32, subjects: 5 },
    { id: 2, name: "Grade 9 - Section B", teacher: "Ms. Muskan Shah", students: 28, subjects: 6 },
    { id: 3, name: "Grade 11 - Section C", teacher: "Mr. David Khadka", students: 30, subjects: 5 },
    { id: 4, name: "Grade 8 - Section A", teacher: "Mrs. Sarah Sing Tahkuri", students: 35, subjects: 6 },
    { id: 5, name: "Grade 12 - Section A", teacher: "Dr. Roshan Katuwal", students: 25, subjects: 4 }
  ]);

  const handleExport = () => {
    // Placeholder for export functionality
    console.log('Exporting class data:', classes);
    alert('Export would generate Excel/Word/PDF files with class records:\n\nClass Name, Teacher, Students, Subjects');
  };

  const handleAddClass = (newClass) => {
    setClasses([...classes, newClass]);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 relative">
      {/* Main Content */}
      <div className={`${showAddModal ? 'blur-sm' : ''}`}>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#111827]">Classes</h2>
            <p className="text-sm text-[#6B7280]">Manage all class sections</p>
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
            
              Add Class
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 mb-15">
          {classes.map(classItem => (
            <ClassCard 
              key={classItem.id}
              name={classItem.name} 
              teacher={classItem.teacher} 
              students={classItem.students} 
              subjects={classItem.subjects}
            />
          ))}
        </div>
      </div>

      {/* Add Class Modal */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add New Class</h3>
              <button 
                onClick={() => setShowAddModal(false)} 
                className="text-[#6B7280] hover:text-[#111827]"
              >
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Class Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="e.g., Grade 10 - Section A"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Teacher</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter teacher's name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Grade Level</label>
                <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]">
                  <option value="">Select grade</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                  <option value="11">Grade 11</option>
                  <option value="12">Grade 12</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Section</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="e.g., Section A"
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
                onClick={() => {
                  // In a real app, collect form data here
                  handleAddClass({
                    id: Date.now(),
                    name: "New Class",
                    teacher: "New Teacher",
                    students: 0,
                    subjects: 0
                  });
                }}
                className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
              >
                Add Class
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Classes;