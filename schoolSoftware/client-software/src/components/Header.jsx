// import { useState } from 'react';
// import { FiBell, FiSearch, FiUser, FiLogOut, FiX } from 'react-icons/fi';

// const Header = ({ pageTitle }) => {
//   const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
//   const [isSearchOpen, setIsSearchOpen] = useState(false);

//   return (
//     <header className="bg-white dark:bg-dark-card shadow-sm py-4 px-6 flex items-center justify-between sticky top-0 z-30">
//       {/* Left section - Only page title */}
//       <div className="flex items-center">
//         <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
//           {pageTitle}
//         </h1>
//       </div>

//       {/* Right section */}
//       <div className="flex items-center space-x-4">
//         {/* Search bar */}
//         <div className="relative">
//           <button
//             onClick={() => setIsSearchOpen(true)}
//             className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
//             aria-label="Search"
//           >
//             <FiSearch size={18} />
//           </button>

//           {isSearchOpen && (
//             <div className="absolute right-0 top-0 bg-white dark:bg-gray-800 shadow-lg rounded-md p-2 flex items-center w-64">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="w-full px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
//                 autoFocus
//               />
//               <button
//                 onClick={() => setIsSearchOpen(false)}
//                 className="ml-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
//               >
//                 <FiX size={18} />
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Notifications */}
//         <button
//           className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 relative"
//           aria-label="Notifications"
//         >
//           <FiBell size={18} />
//           <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
//         </button>

//         {/* User profile dropdown */}
//         <div className="relative mr-10 ml-5">
//           <button
//             onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
//             className="flex items-center space-x-2 focus:outline-none"
//             aria-label="User profile"
//           >
//             <div className="w-8 h-8 rounded-full bg-[#E5E7EB] dark:bg-gray-700 flex items-center justify-center">
//               <span className="text-sm font-medium text-[#374151] dark:text-gray-200">AD</span>
//             </div>
//             <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden md:block">Admin User</span>
//           </button>

//           {isProfileDropdownOpen && (
//             <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50">
//               <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
//                 <p className="text-sm text-gray-800 dark:text-gray-200">Admin User</p>
//                 <p className="text-xs text-gray-500 dark:text-gray-400">admin@school.edu</p>
//               </div>
//               <button
//                 className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
//                 onClick={() => setIsProfileDropdownOpen(false)}
//               >
//                 <FiUser size={16} className="mr-2" />
//                 Profile
//               </button>
//               <button
//                 className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
//                 onClick={() => setIsProfileDropdownOpen(false)}
//               >
//                 <FiLogOut size={16} className="mr-2" />
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;



import { useState } from 'react';
import { FiBell, FiSearch, FiUser, FiLogOut, FiX, FiSun, FiMoon } from 'react-icons/fi';

const Header = ({ admin, theme, setTheme }) => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.location.reload();
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  return (
    <header className="bg-white dark:bg-dark-card shadow-sm py-4 px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        {/* Search bar */}
        <div className="relative">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Search"
          >
            <FiSearch size={18} />
          </button>

          {isSearchOpen && (
            <div className="absolute right-0 top-0 bg-white dark:bg-gray-800 shadow-lg rounded-md p-2 flex items-center w-64">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                autoFocus
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="ml-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <FiX size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Notifications */}
        <button
          className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 relative"
          aria-label="Notifications"
        >
          <FiBell size={18} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            className="flex items-center space-x-2 focus:outline-none"
            aria-label="User profile"
          >
            <div className="w-8 h-8 rounded-full bg-[#E5E7EB] dark:bg-gray-700 flex items-center justify-center">
              {admin.avatar ? (
                <img src={admin.avatar} alt="Admin" className="w-8 h-8 rounded-full" />
              ) : (
                <span className="text-sm font-medium text-[#374151] dark:text-gray-200">
                  {admin.name?.[0]?.toUpperCase() || 'A'}
                </span>
              )}
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden md:block">
              {admin.name}
            </span>
          </button>

          {isProfileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50">
              <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                <p className="text-sm text-gray-800 dark:text-gray-200">{admin.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{admin.email}</p>
              </div>
              <button
                className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                onClick={() => setIsProfileDropdownOpen(false)}
              >
                <FiUser size={16} className="mr-2" />
                Profile
              </button>
              <button
                className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                onClick={handleLogout}
              >
                <FiLogOut size={16} className="mr-2" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;