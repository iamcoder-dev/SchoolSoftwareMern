const TeacherTable = () => {
  const teachers = [
    { id: 1, name: 'Dr. Ritu Karki', subject: 'Mathematics', contact: 'ritu@school.edu', classes: '10A, 11B', status: 'Active' },
    { id: 2, name: 'Ms. Muskan Shah', subject: 'English', contact: 'muskan@school.edu', classes: '9A, 9B', status: 'Active' },
    { id: 3, name: 'Mr. David Khadka', subject: 'Science', contact: 'david@school.edu', classes: '11A, 12B', status: 'On Leave' },
    { id: 4, name: 'Mr. Roshan Katuwal', subject: 'Computer', contact: 'roshan@school.edu', classes: '8A, 8B, 10C', status: 'Active' },
  ];
  
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-[#E5E7EB]">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Subject</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Contact</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Classes</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-[#6B7280] uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-[#E5E7EB]">
          {teachers.map(teacher => (
            <tr key={teacher.id} className="hover:bg-[#F9FAF9]">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 bg-[#E5E7EB] rounded-full flex items-center justify-center">
                    <span className="text-[#374151]">{teacher.name.charAt(0)}</span>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-[#111827]">{teacher.name}</div>
                    <div className="text-sm text-[#6B7280]">ID: {teacher.id}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#374151]">
                {teacher.subject}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B7280]">
                {teacher.contact}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#374151]">
                {teacher.classes}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                  ${teacher.status === 'Active' ? 'bg-green-100 text-green-800' : 
                    teacher.status === 'On Leave' ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'}`}>
                  {teacher.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button className="text-[#10B981] hover:text-[#34D399] mr-3">
                  Edit
                </button>
                <button className="text-red-500 hover:text-red-700">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-[#6B7280]">
          Showing 1 to 4 of 4 entries
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border border-[#E5E7EB] rounded text-sm text-[#374151]">
            Previous
          </button>
          <button className="px-3 py-1 bg-[#10B981] text-white rounded text-sm">
            1
          </button>
          <button className="px-3 py-1 border border-[#E5E7EB] rounded text-sm text-[#374151]">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherTable;