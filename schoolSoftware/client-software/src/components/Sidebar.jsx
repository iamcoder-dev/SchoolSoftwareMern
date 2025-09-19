// import { NavLink } from 'react-router-dom';
// import { 
//   FiHome, 
//   FiUsers, 
//   FiUser, 
//   FiBook, 
//   FiCheckSquare, 
//   FiAward,
//   FiSettings,
//   FiMenu,
//   FiX,
//   FiSun,
//   FiMoon,

// } from 'react-icons/fi';
// import { FaClipboard } from 'react-icons/fa';
// import { useState, useEffect } from 'react';

// const Sidebar = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [darkMode, setDarkMode] = useState(() => {
//     // Check for saved theme preference or use system preference
//     if (typeof window !== 'undefined') {
//       const savedTheme = localStorage.getItem('theme');
//       if (savedTheme) return savedTheme === 'dark';
//       return window.matchMedia('(prefers-color-scheme: dark)').matches;
//     }
//     return false;
//   });

//   // Apply dark mode class to document
//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add('dark');
//       localStorage.setItem('theme', 'dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//       localStorage.setItem('theme', 'light');
//     }
//   }, [darkMode]);

//   return (
//     <>
//       {/* Mobile menu button */}
//       <button 
//         className="lg:hidden fixed top-4 right-4 z-50 p-2 rounded-md bg-[#10B981] dark:bg-dark-primary text-white"
//         onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//         aria-label="Toggle menu"
//       >
//         {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
//       </button>

//       {/* Sidebar */}
//       <div className={`
//         fixed lg:static inset-y-0 left-0 z-40
//         w-64 bg-white dark:bg-dark-card shadow-sm p-4 flex flex-col
//         transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
//         lg:translate-x-0 transition-transform duration-200 ease-in-out
//       `}>
//         <div className="mb-8 p-4 flex justify-between items-center ">
//           <h1 className="text-2xl font-bold text-[#10B981] dark:text-dark-primary ">EduCore</h1>
//           <button 
//             onClick={() => setDarkMode(!darkMode)}
//             className="p-2 rounded-full bg-[#E5E7EB] dark:bg-gray-700 text-[#374151] dark:text-gray-200"
//             aria-label="Toggle dark mode"
//           >
//             {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
//           </button>
//         </div>
        
//         <nav className="flex-1">
//           <ul className="space-y-2">
//             <SidebarItem 
//               to="/" 
//               icon={<FiHome size={20} className="flex-shrink-0" />} 
//               text="Dashboard" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//             <SidebarItem 
//               to="/students" 
//               icon={<FiUsers size={20} className="flex-shrink-0" />} 
//               text="Students" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//             <SidebarItem 
//               to="/teachers" 
//               icon={<FiUser size={20} className="flex-shrink-0" />} 
//               text="Teachers" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//             <SidebarItem 
//               to="/classes" 
//               icon={<FiBook size={20} className="flex-shrink-0" />} 
//               text="Classes" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//             <SidebarItem 
//               to="/attendance" 
//               icon={<FiCheckSquare size={20} className="flex-shrink-0" />} 
//               text="Attendance" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//             <SidebarItem 
//               to="/grades" 
//               icon={<FiAward size={20} className="flex-shrink-0" />} 
//               text="Grades" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//              <SidebarItem 
//               to="/marksheet" 
//               icon={<FaClipboard size={20} className="flex-shrink-0" />} 
//               text="Marksheet" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//             <SidebarItem 
//               to="/settings" 
//               icon={<FiSettings size={20} className="flex-shrink-0" />} 
//               text="Settings" 
//               onClick={() => setIsMobileMenuOpen(false)}
//             />
//           </ul>
//         </nav>
        
//         <div className="mt-auto p-4 border-t border-gray-100 dark:border-gray-700">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 rounded-full bg-[#E5E7EB] dark:bg-gray-900 flex items-center justify-center">
//               <span className="text-[#374151] dark:text-gray-200">AD</span>
//             </div>
//             <div>
//               <p className="text-sm font-medium text-[#111827] dark:text-green-600">Admin User</p>
//               <p className="text-xs text-[#6B7280] dark:text-bluee-400">admin@school.edu</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// const SidebarItem = ({ to, icon, text, onClick }) => {
//   return (
//     <li>
//       <NavLink
//         to={to}
//         onClick={onClick}
//         className={({ isActive }) => 
//           `flex items-center p-3 rounded-lg transition-colors ${
//             isActive 
//               ? 'bg-[#10B981] dark:bg-dark-primary text-white' 
//               : 'text-[#374151] dark:text-gray-300 hover:bg-[#E5E7EB] dark:hover:bg-gray-700'
//           }`
//         }
//       >
//         <span className="mr-3 ">{icon}</span>
//         <span>{text}</span>
//       </NavLink>
//     </li>
//   );
// };

// export default Sidebar;







































import { NavLink } from 'react-router-dom';
import { 
  FiHome, FiUsers, FiUser, FiBook, FiCheckSquare, 
  FiAward, FiSettings, FiMenu, FiX, FiSun, FiMoon 
} from 'react-icons/fi';
import { FaClipboard } from 'react-icons/fa';

const Sidebar = ({ admin, theme, setTheme, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  return (
    <>
      <button 
        className="lg:hidden fixed top-4 right-4 z-50 p-2 rounded-md bg-[#10B981] dark:bg-dark-primary text-white"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <div className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 bg-white dark:bg-dark-card shadow-sm p-4 flex flex-col
        transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 transition-transform duration-200 ease-in-out
      `}>
        <div className="mb-8 p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#10B981] dark:text-dark-primary">EduCore</h1>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-[#E5E7EB] dark:bg-gray-700 text-[#374151] dark:text-gray-200"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>
        
        <nav className="flex-1">
          <ul className="space-y-2">
            <SidebarItem to="/" icon={<FiHome size={20} />} text="Dashboard" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem to="/students" icon={<FiUsers size={20} />} text="Students" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem to="/teachers" icon={<FiUser size={20} />} text="Teachers" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem to="/classes" icon={<FiBook size={20} />} text="Classes" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem to="/attendance" icon={<FiCheckSquare size={20} />} text="Attendance" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem to="/grades" icon={<FiAward size={20} />} text="Grades" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem to="/marksheet" icon={<FaClipboard size={20} />} text="Marksheet" onClick={() => setIsMobileMenuOpen(false)} />
            <SidebarItem to="/settings" icon={<FiSettings size={20} />} text="Settings" onClick={() => setIsMobileMenuOpen(false)} />
          </ul>
        </nav>
        
        <div className="mt-auto p-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#E5E7EB] dark:bg-gray-900 flex items-center justify-center">
              {admin.avatar ? (
                <img src={admin.avatar} alt="Admin" className="w-10 h-10 rounded-full" />
              ) : (
                <span className="text-[#374151] dark:text-gray-200 font-medium">
                  {admin.name?.[0]?.toUpperCase() || 'A'}
                </span>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-[#111827] dark:text-gray-200">{admin.name}</p>
              <p className="text-xs text-[#6B7280] dark:text-gray-400">{admin.email}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const SidebarItem = ({ to, icon, text, onClick }) => {
  return (
    <li>
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) => 
          `flex items-center p-3 rounded-lg transition-colors ${
            isActive 
              ? 'bg-[#10B981] dark:bg-dark-primary text-white' 
              : 'text-[#374151] dark:text-gray-300 hover:bg-[#E5E7EB] dark:hover:bg-gray-700'
          }`
        }
      >
        <span className="mr-3">{icon}</span>
        <span>{text}</span>
      </NavLink>
    </li>
  );
};

export default Sidebar;