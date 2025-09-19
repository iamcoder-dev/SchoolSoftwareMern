const ClassCard = ({ name, teacher, students, subjects }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-[#111827]">{name}</h3>
          <p className="text-sm text-[#6B7280] mt-1">Teacher: {teacher}</p>
        </div>
        <div className="p-2 bg-[#E5E7EB] rounded-lg">
          <span className="material-icons-outlined text-[#374151]">school</span>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between">
        <div>
          <p className="text-sm text-[#6B7280]">Students</p>
          <p className="text-lg font-medium text-[#111827]">{students}</p>
        </div>
        <div>
          <p className="text-sm text-[#6B7280]">Subjects</p>
          <p className="text-lg font-medium text-[#111827]">{subjects}</p>
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex justify-between">
        <button className="text-sm text-[#10B981] font-medium flex items-center">
          <span className="material-icons-outlined mr-1 text-base">Visibility</span>
      
        </button>
        <button className="text-sm text-[#374151] font-medium flex items-center">
          <span className="material-icons-outlined mr-1 text-base">Edit</span>
        
        </button>
        <button className="text-sm text-red-500 font-medium flex items-center">
          <span className="material-icons-outlined mr-1 text-base">Delete</span>
      
        </button>
      </div>
    </div>
  );
};

export default ClassCard;