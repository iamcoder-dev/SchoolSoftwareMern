// import StatCard from '../components/StatCard';

// const Dashboard = () => {
//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-[#111827]">Dashboard</h2>
//         <div className="flex space-x-3">
//           <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
//             Export
//           </button>
//           <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium">
//             Add New
//           </button>
//         </div>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatCard 
//           title="Total Students" 
//           value="1,245" 
//           change="+12%"
//           icon="people" 
//         />
//         <StatCard 
//           title="Total Teachers" 
//           value="48" 
//           change="+5%"
//           icon="person" 
//         />
//         <StatCard 
//           title="Classes" 
//           value="32" 
//           change="+3"
//           icon="school" 
//         />
//         <StatCard 
//           title="Attendance Today" 
//           value="92%" 
//           change="+2%"
//           icon="checklist" 
//         />
//       </div>
      
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white p-6 rounded-xl shadow-sm">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-medium text-[#111827]">Recent Activities</h3>
//             <button className="text-sm text-[#10B981]">View All</button>
//           </div>
//           <ActivityList />
//         </div>
        
//         <div className="bg-white p-6 rounded-xl shadow-sm">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-medium text-[#111827]">Upcoming Events</h3>
//             <button className="text-sm text-[#10B981]">View All</button>
//           </div>
//           <EventList />
//         </div>
//       </div>
//     </div>
//   );
// };

// const ActivityList = () => {
//   const activities = [
//     { id: 1, title: 'New student enrolled', time: '10 min ago', icon: 'person_add' },
//     { id: 2, title: 'Math class updated', time: '25 min ago', icon: 'edit' },
//     { id: 3, title: 'Attendance marked', time: '1 hour ago', icon: 'check' },
//     { id: 4, title: 'New teacher added', time: '2 hours ago', icon: 'person_add' },
//   ];
  
//   return (
//     <ul className="space-y-4">
//       {activities.map(activity => (
//         <li key={activity.id} className="flex items-start">
//           <div className="p-2 bg-[#E5E7EB] rounded-full mr-3">
//             <span className="material-icons-outlined text-[#374151]">{activity.icon}</span>
//           </div>
//           <div>
//             <p className="text-sm font-medium text-[#111827]">{activity.title}</p>
//             <p className="text-xs text-[#6B7280]">{activity.time}</p>
//           </div>
//         </li>
//       ))}
//     </ul>
//   );
// };

// const EventList = () => {
//   const events = [
//     { id: 1, title: 'Parent-Teacher Meeting', date: 'May 15, 2023', time: '10:00 AM' },
//     { id: 2, title: 'Sports Day', date: 'May 20, 2023', time: '8:00 AM' },
//     { id: 3, title: 'Final Exams Begin', date: 'May 25, 2023', time: '9:00 AM' },
//   ];
  
//   return (
//     <ul className="space-y-4">
//       {events.map(event => (
//         <li key={event.id} className="p-3 bg-[#F9FAF9] rounded-lg">
//           <p className="text-sm font-medium text-[#111827]">{event.title}</p>
//           <div className="flex justify-between mt-1">
//             <p className="text-xs text-[#6B7280]">{event.date}</p>
//             <p className="text-xs text-[#6B7280]">{event.time}</p>
//           </div>
//         </li>
//       ))}
//     </ul>
//   );
// };

// export default Dashboard;





import { useState } from 'react';
import StatCard from '../components/StatCard';
import { 
  FaUsers,
  FaChalkboardTeacher,
  FaSchool,
  FaClipboardList,
  FaUserPlus,
  FaEdit,
  FaCheck
} from 'react-icons/fa';

const Dashboard = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'student', 'teacher', 'class', 'event'
  
  // Sample data
  const [stats, setStats] = useState({
    students: 1245,
    teachers: 48,
    classes: 32,
    attendance: '92%'
  });
  
  const [events, setEvents] = useState([
    { id: 1, title: 'Parent-Teacher Meeting', date: 'May 15, 2023', time: '10:00 AM' },
    { id: 2, title: 'Sports Day', date: 'May 20, 2023', time: '8:00 AM' },
    { id: 3, title: 'Final Exams Begin', date: 'May 25, 2023', time: '9:00 AM' },
  ]);

 const [activities] = useState([
  { 
    id: 1, 
    title: 'New student enrolled', 
    time: '10 min ago', 
    icon: <FaUserPlus className="text-blue-500" /> 
  },
  { 
    id: 2, 
    title: 'Math class updated', 
    time: '25 min ago', 
    icon: <FaEdit className="text-yellow-500" /> 
  },
  { 
    id: 3, 
    title: 'Attendance marked', 
    time: '1 hour ago', 
    icon: <FaCheck className="text-green-500" /> 
  },
  { 
    id: 4, 
    title: 'New teacher added', 
    time: '2 hours ago', 
    icon: <FaUserPlus className="text-blue-500" /> 
  },
]);

  // Sample data for export
  const studentData = [
    { name: 'John Doe', rollNo: '101', class: '10A', attendance: '95%' },
    { name: 'Jane Smith', rollNo: '102', class: '10A', attendance: '98%' },
  ];

  const teacherData = [
    { name: 'Mr. Johnson', subject: 'Mathematics', classes: '10A, 11B' },
    { name: 'Ms. Williams', subject: 'Science', classes: '9C, 10B' },
  ];

  const handleAddStudent = () => {
    setStats({...stats, students: stats.students + 1});
    setActiveModal(null);
  };

  const handleAddTeacher = () => {
    setStats({...stats, teachers: stats.teachers + 1});
    setActiveModal(null);
  };

  const handleAddClass = () => {
    setStats({...stats, classes: stats.classes + 1});
    setActiveModal(null);
  };

  const handleAddEvent = (newEvent) => {
    setEvents([newEvent, ...events]);
    setActiveModal(null);
  };

  const handleExport = () => {
    // Placeholder for export functionality
    console.log('Exporting:', { studentData, teacherData });
    alert('Export would generate Excel/Word/PDF files with:\n\nStudents: Name, Roll No, Class, Attendance\nTeachers: Name, Subject, Classes');
  };

  return (
    <div className="space-y-6 relative">
      {/* Main Dashboard Content */}
      <div className={`${activeModal ? 'blur-sm' : ''}`}>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-[#111827]">Dashboard</h2>
          <div className="flex space-x-3 relative">
            <button 
              className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium"
              onClick={handleExport}
            >
              Export
            </button>
            <div className="relative">
              <button 
                className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium flex items-center"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                Add New
              
              </button>
              
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-[#E5E7EB]">
                  <div className="py-1">
                    <button 
                      className="block px-4 py-2 text-sm text-[#374151] hover:bg-[#F3F4F6] w-full text-left"
                      onClick={() => {
                        setActiveModal('student');
                        setShowDropdown(false);
                      }}
                    >
                      Add Student
                    </button>
                    <button 
                      className="block px-4 py-2 text-sm text-[#374151] hover:bg-[#F3F4F6] w-full text-left"
                      onClick={() => {
                        setActiveModal('teacher');
                        setShowDropdown(false);
                      }}
                    >
                      Add Teacher
                    </button>
                    <button 
                      className="block px-4 py-2 text-sm text-[#374151] hover:bg-[#F3F4F6] w-full text-left"
                      onClick={() => {
                        setActiveModal('class');
                        setShowDropdown(false);
                      }}
                    >
                      Add Class
                    </button>
                    <button 
                      className="block px-4 py-2 text-sm text-[#374151] hover:bg-[#F3F4F6] w-full text-left"
                      onClick={() => {
                        setActiveModal('event');
                        setShowDropdown(false);
                      }}
                    >
                      Add Event
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6 mb-6">
          <StatCard 
    title="Total Students" 
    value={stats.students.toLocaleString()} 
    change="+12%"
    icon={<FaUsers className="text-blue-500 text-2xl" />} 
  />
  <StatCard 
    title="Total Teachers" 
    value={stats.teachers.toString()} 
    change="+5%"
    icon={<FaChalkboardTeacher className="text-green-500 text-2xl" />} 
  />
  <StatCard 
    title="Classes" 
    value={stats.classes.toString()} 
    change="+3"
    icon={<FaSchool className="text-purple-500 text-2xl" />} 
  />
  <StatCard 
    title="Attendance Today" 
    value={stats.attendance} 
    change="+2%"
    icon={<FaClipboardList className="text-orange-500 text-2xl" />} 
  />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-5 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Recent Activities</h3>
              <button className="text-sm text-[#10B981]">
                View All
              </button>
            </div>
            <ul className="space-y-4">
              {activities.map(activity => (
                <li key={activity.id} className="flex items-start">
                  <div className="p-2 bg-[#E5E7EB] rounded-full mr-3">
                    <span className="material-icons-outlined text-[#374151]">{activity.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111827]">{activity.title}</p>
                    <p className="text-xs text-[#6B7280]">{activity.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Upcoming Events</h3>
              <button className="text-sm text-[#10B981]">
                View All
              </button>
            </div>
            <ul className="space-y-4">
              {events.map(event => (
                <li key={event.id} className="p-3 bg-[#F9FAF9] rounded-lg">
                  <p className="text-sm font-medium text-[#111827]">{event.title}</p>
                  <div className="flex justify-between mt-1">
                    <p className="text-xs text-[#6B7280]">{event.date}</p>
                    <p className="text-xs text-[#6B7280]">{event.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Modals - Appear over blurred background */}
      {activeModal === 'student' && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add New Student</h3>
              <button onClick={() => setActiveModal(null)} className="text-[#6B7280] hover:text-[#111827]">
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter student name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Roll Number</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter roll number"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 border border-[#E5E7EB] text-[#374151] rounded-md text-sm font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddStudent}
                className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
              >
                Add Student
              </button>
            </div>
          </div>
        </div>
      )}
      
      {activeModal === 'teacher' && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add New Teacher</h3>
              <button onClick={() => setActiveModal(null)} className="text-[#6B7280] hover:text-[#111827]">
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter teacher name"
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
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setActiveModal(null)}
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
      
      {activeModal === 'class' && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add New Class</h3>
              <button onClick={() => setActiveModal(null)} className="text-[#6B7280] hover:text-[#111827]">
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Class Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter class name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Grade Level</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter grade level"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 border border-[#E5E7EB] text-[#374151] rounded-md text-sm font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddClass}
                className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
              >
                Add Class
              </button>
            </div>
          </div>
        </div>
      )}
      
      {activeModal === 'event' && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-[#111827]">Add New Event</h3>
              <button onClick={() => setActiveModal(null)} className="text-[#6B7280] hover:text-[#111827]">
                <span className="material-icons-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Event Title</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  placeholder="Enter event title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Date</label>
                <input 
                  type="date" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Time</label>
                <input 
                  type="time" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 border border-[#E5E7EB] text-[#374151] rounded-md text-sm font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  // In a real app, you would collect the form data here
                  handleAddEvent({
                    id: Date.now(),
                    title: 'New Event',
                    date: new Date().toLocaleDateString(),
                    time: '12:00 PM'
                  });
                }}
                className="px-4 py-2 bg-[#10B981] text-white rounded-md text-sm font-medium"
              >
                Add Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;