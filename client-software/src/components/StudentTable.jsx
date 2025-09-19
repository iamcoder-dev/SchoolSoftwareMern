const StudentTable = () => {
  const students = [
    { id: 1, name: 'Roshan Karki', grade: '10', class: 'A', contact: 'roshan@example.com', status: 'Active' },
    { id: 2, name: 'Sara Bisokarma', grade: '9', class: 'B', contact: 'sara@example.com', status: 'Active' },
    { id: 3, name: 'Kushal Khadka', grade: '11', class: 'C', contact: 'kushal@example.com', status: 'Inactive' },
    { id: 4, name: 'Ritesh Shing Thakuri', grade: '12', class: 'A', contact: 'ritesh@example.com', status: 'Active' },
    { id: 5, name: 'David Kunal', grade: '10', class: 'B', contact: 'david@example.com', status: 'Active' },
  ];
  
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-[#E5E7EB]">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Grade</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Class</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Contact</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-[#6B7280] uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-[#E5E7EB]">
          {students.map(student => (
            <tr key={student.id} className="hover:bg-[#F9FAF9]">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 bg-[#E5E7EB] rounded-full flex items-center justify-center">
                    <span className="text-[#374151]">{student.name.charAt(0)}</span>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-[#111827]">{student.name}</div>
                    <div className="text-sm text-[#6B7280]">ID: {student.id}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#374151]">
                {student.grade}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#374151]">
                {student.class}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6B7280]">
                {student.contact}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                  ${student.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {student.status}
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
          Showing 1 to 5 of 25 entries
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border border-[#E5E7EB] rounded text-sm text-[#374151]">
            Previous
          </button>
          <button className="px-3 py-1 bg-[#10B981] text-white rounded text-sm">
            1
          </button>
          <button className="px-3 py-1 border border-[#E5E7EB] rounded text-sm text-[#374151]">
            2
          </button>
          <button className="px-3 py-1 border border-[#E5E7EB] rounded text-sm text-[#374151]">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentTable;