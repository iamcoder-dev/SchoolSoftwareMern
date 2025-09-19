const StatCard = ({ title, value, change, icon }) => {
  const isPositive = change.startsWith('+');
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-[#6B7280]">{title}</p>
          <p className="text-2xl font-bold text-[#111827] mt-1">{value}</p>
        </div>
        <div className="p-3 bg-[#E5E7EB] rounded-lg">
          <span className="material-icons-outlined text-[#374151]">{icon}</span>
        </div>
      </div>
      <div className={`mt-4 text-sm ${isPositive ? 'text-[#10B981]' : 'text-red-500'}`}>
        {change} from last month
      </div>
    </div>
  );
};

export default StatCard;