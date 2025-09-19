const GradeTable = () => {
  const gradeData = [
    { id: 1, name: 'Anupriya Karki', class: '10A', math: 'A', english: 'B+', science: 'A-', average: 'A-' },
    { id: 2, name: 'Sara Rajbansi', class: '9B', math: 'B', english: 'A', science: 'B+', average: 'B+' },
    { id: 3, name: 'Muna Karki', class: '11C', math: 'A', english: 'A-', science: 'A', average: 'A' },
    { id: 4, name: 'Rupa Karki', class: '12A', math: 'A+', english: 'A', science: 'A+', average: 'A+' },
  ];
  
  const getGradeColor = (grade) => {
    if (grade.includes('A')) return 'bg-green-100 text-green-800';
    if (grade.includes('B')) return 'bg-blue-100 text-blue-800';
    if (grade.includes('C')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };
  
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-[#E5E7EB]">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Student</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Class</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Math</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">English</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Science</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[#6B7280] uppercase tracking-wider">Average</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-[#6B7280] uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-[#E5E7EB]">
          {gradeData.map(student => (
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
                {student.class}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeColor(student.math)}`}>
                  {student.math}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeColor(student.english)}`}>
                  {student.english}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeColor(student.science)}`}>
                  {student.science}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeColor(student.average)}`}>
                  {student.average}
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

export default GradeTable;