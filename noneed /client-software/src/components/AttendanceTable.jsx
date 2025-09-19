const AttendanceTable = () => {
  const attendanceData = [
    { id: 1, name: 'Supriya khadka', class: '10A', date: '2023-05-01', status: 'Present' },
    { id: 2, name: 'Sahil Shah', class: '9B', date: '2023-05-01', status: 'Absent' },
    { id: 3, name: 'Sushil Karel', class: '11C', date: '2023-05-01', status: 'Late' },
    { id: 4, name: 'Priyush Karki', class: '12A', date: '2023-05-01', status: 'Present' },
  ];
  
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-[#E5E7EB]">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Student</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Class</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Date</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-[#6B7280] uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-[#E5E7EB]">
          {attendanceData.map(record => (
            <tr key={record.id} className="hover:bg-[#F9FAF9]">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 bg-[#E5E7EB] rounded-full flex items-center justify-center">
                    <span className="text-[#374151]">{record.name.charAt(0)}</span>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-[#111827]">{record.name}</div>
                    <div className="text-sm text-[#6B7280]">ID: {record.id}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#374151]">
                {record.class}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#374151]">
                {record.date}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                  ${record.status === 'Present' ? 'bg-green-100 text-green-800' : 
                    record.status === 'Absent' ? 'bg-red-100 text-red-800' : 
                    'bg-yellow-100 text-yellow-800'}`}>
                  {record.status}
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

export default AttendanceTable;