// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import Dashboard from './pages/Dashboard';
// import Students from './pages/Students';
// import Teachers from './pages/Teachers';
// import Classes from './pages/Classes';
// import Attendance from './pages/Attendance';
// import Grades from './pages/Grades';
// import Settings from './pages/Setting';
// import Marksheet from './pages/Marksheet';
// function App() {
//   return (
//     <Router>
//       <div className="flex h-screen bg-[#F9FAF9]">
//         <Sidebar />
//         <div className="flex-1 overflow-y-auto p-6">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/students" element={<Students />} />
//             <Route path="/teachers" element={<Teachers />} />
//             <Route path="/classes" element={<Classes />} />
//             <Route path="/attendance" element={<Attendance />} />
//             <Route path="/grades" element={<Grades />} />
//             <Route path="/settings" element={<Settings />} />
//                <Route path="/marksheet" element={<Marksheet />} />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;






import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Classes from './pages/Classes';
import Attendance from './pages/Attendance';
import Grades from './pages/Grades';
import Settings from './pages/Setting';
import Marksheet from './pages/Marksheet';
import { useState } from 'react';

// Create a component that uses useLocation
function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  
  // Get current page title based on route
  const getPageTitle = () => {
    const titles = {
      '/': 'Dashboard',
      '/students': 'Students',
      '/teachers': 'Teachers',
      '/classes': 'Classes',
      '/attendance': 'Attendance',
      '/grades': 'Grades',
      '/settings': 'Settings',
      '/marksheet': 'Marksheet'
    };
    return titles[location.pathname] || 'Dashboard';
  };

  return (
    <div className="flex h-screen bg-[#F9FAF9] dark:bg-dark-bg">
      <Sidebar isMobileMenuOpen={sidebarOpen} setIsMobileMenuOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header pageTitle={getPageTitle()} />
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/grades" element={<Grades />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/marksheet" element={<Marksheet />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;