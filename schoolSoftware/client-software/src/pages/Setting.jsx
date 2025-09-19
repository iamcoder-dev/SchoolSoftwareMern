

// import { useEffect, useState } from 'react';
// import axios from 'axios';

// const Settings = ({ admin, setAdmin, theme, setTheme }) => {
//   const [settings, setSettings] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const token = localStorage.getItem('adminToken');

//   useEffect(() => {
//     fetchSettings();
//   }, []);

//   const fetchSettings = async () => {
//     try {
//       const { data } = await axios.get('http://localhost:5000/api/settings', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setSettings(data);
//     } catch (err) {
//       console.error('Failed to fetch settings:', err);
//     }
//   };

//   const handleSave = async () => {
//     setLoading(true);
//     try {
//       const { data } = await axios.put(
//         'http://localhost:5000/api/settings',
//         settings,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setSettings(data);
      
//       // Update theme if changed
//       if (settings.theme.appearance !== theme) {
//         setTheme(settings.theme.appearance);
//       }

//       // Update admin info if account details changed
//       if (settings.account.name !== admin.name || settings.account.email !== admin.email) {
//         setAdmin({
//           ...admin,
//           name: settings.account.name,
//           email: settings.account.email,
//           avatar: settings.account.avatar,
//         });
//       }

//       alert('Settings saved successfully');
//     } catch (err) {
//       console.error('Failed to save settings:', err);
//       alert('Error saving settings');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!settings) return <div className="p-6">Loading settings...</div>;

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h2 className="text-2xl font-bold text-[#111827] dark:text-white">Settings</h2>
//           <p className="text-sm text-[#6B7280] dark:text-gray-400">Manage system configurations</p>
//         </div>
//       </div>
      
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2 space-y-6">
//           {/* School Information */}
//           <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm">
//             <h3 className="text-lg font-medium text-[#111827] dark:text-white mb-4">School Information</h3>
//             <div className="space-y-4">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">School Name</label>
//                   <input 
//                     type="text" 
//                     className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                     value={settings.schoolInfo.name}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       schoolInfo: { ...settings.schoolInfo, name: e.target.value }
//                     })}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">School Code</label>
//                   <input 
//                     type="text" 
//                     className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                     value={settings.schoolInfo.code}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       schoolInfo: { ...settings.schoolInfo, code: e.target.value }
//                     })}
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Address</label>
//                 <textarea 
//                   rows={3}
//                   className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                   value={settings.schoolInfo.address}
//                   onChange={(e) => setSettings({
//                     ...settings,
//                     schoolInfo: { ...settings.schoolInfo, address: e.target.value }
//                   })}
//                 />
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Phone</label>
//                   <input 
//                     type="text" 
//                     className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                     value={settings.schoolInfo.phone}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       schoolInfo: { ...settings.schoolInfo, phone: e.target.value }
//                     })}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Email</label>
//                   <input 
//                     type="email" 
//                     className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                     value={settings.schoolInfo.email}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       schoolInfo: { ...settings.schoolInfo, email: e.target.value }
//                     })}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Website</label>
//                   <input 
//                     type="url" 
//                     className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                     value={settings.schoolInfo.website}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       schoolInfo: { ...settings.schoolInfo, website: e.target.value }
//                     })}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           {/* Academic Settings */}
//           <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm">
//             <h3 className="text-lg font-medium text-[#111827] dark:text-white mb-4">Academic Settings</h3>
//             <div className="space-y-4">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Academic Year</label>
//                   <input 
//                     type="text" 
//                     className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                     value={settings.academic.year}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       academic: { ...settings.academic, year: e.target.value }
//                     })}
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Grading System</label>
//                   <select 
//                     className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                     value={settings.academic.gradingSystem}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       academic: { ...settings.academic, gradingSystem: e.target.value }
//                     })}
//                   >
//                     <option>Letter Grades (A-F)</option>
//                     <option>Percentage</option>
//                     <option>GPA (4.0 scale)</option>
//                   </select>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         <div className="space-y-6">
//           {/* Theme Preferences */}
//           <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm">
//             <h3 className="text-lg font-medium text-[#111827] dark:text-white mb-4">Theme Preferences</h3>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-2">Appearance</label>
//                 <select
//                   className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                   value={settings.theme.appearance}
//                   onChange={(e) => setSettings({
//                     ...settings,
//                     theme: { ...settings.theme, appearance: e.target.value }
//                   })}
//                 >
//                   <option value="light">Light</option>
//                   <option value="dark">Dark</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-2">Primary Color</label>
//                 <input
//                   type="color"
//                   className="w-full h-10 rounded-lg cursor-pointer"
//                   value={settings.theme.color}
//                   onChange={(e) => setSettings({
//                     ...settings,
//                     theme: { ...settings.theme, color: e.target.value }
//                   })}
//                 />
//               </div>
//             </div>
//           </div>
          
//           {/* Account Settings */}
//           <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm">
//             <h3 className="text-lg font-medium text-[#111827] dark:text-white mb-4">Account Settings</h3>
//             <div className="space-y-4">
//               <div className="flex items-center space-x-4">
//                 <div className="w-16 h-16 rounded-full bg-[#E5E7EB] dark:bg-gray-700 flex items-center justify-center">
//                   {settings.account.avatar ? (
//                     <img src={settings.account.avatar} alt="Avatar" className="w-16 h-16 rounded-full" />
//                   ) : (
//                     <span className="text-2xl text-[#374151] dark:text-gray-200">
//                       {settings.account.name?.[0]?.toUpperCase() || 'A'}
//                     </span>
//                   )}
//                 </div>
//                 <div>
//                   <input
//                     type="text"
//                     placeholder="Avatar URL"
//                     className="w-full px-3 py-1 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg text-sm"
//                     value={settings.account.avatar}
//                     onChange={(e) => setSettings({
//                       ...settings,
//                       account: { ...settings.account, avatar: e.target.value }
//                     })}
//                   />
//                   <p className="text-xs text-[#6B7280] dark:text-gray-400 mt-1">JPG, GIF or PNG. Max size 2MB</p>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Full Name</label>
//                 <input 
//                   type="text" 
//                   className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                   value={settings.account.name}
//                   onChange={(e) => setSettings({
//                     ...settings,
//                     account: { ...settings.account, name: e.target.value }
//                   })}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-[#374151] dark:text-gray-300 mb-1">Email</label>
//                 <input 
//                   type="email" 
//                   className="w-full px-3 py-2 border border-[#E5E7EB] dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
//                   value={settings.account.email}
//                   onChange={(e) => setSettings({
//                     ...settings,
//                     account: { ...settings.account, email: e.target.value }
//                   })}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="flex justify-end">
//         <button
//           className="px-6 py-2 bg-[#10B981] hover:bg-[#0D966C] text-white rounded-lg font-medium disabled:opacity-50"
//           onClick={handleSave}
//           disabled={loading}
//         >
//           {loading ? 'Saving...' : 'Save All Changes'}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Settings;



import { useEffect, useState } from 'react';
import axios from 'axios';

const Settings = ({ admin, setAdmin, theme, setTheme }) => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('adminToken');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/settings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSettings(data);
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { data } = await axios.put(
        'http://localhost:5000/api/settings',
        settings,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSettings(data);
      
      // Update theme if changed
      if (settings.theme.appearance !== theme) {
        setTheme(settings.theme.appearance);
      }

      // Update admin info if account details changed
      if (settings.account.name !== admin.name || settings.account.email !== admin.email) {
        setAdmin({
          ...admin,
          name: settings.account.name,
          email: settings.account.email,
          avatar: settings.account.avatar,
        });
      }

      alert('Settings saved successfully');
    } catch (err) {
      console.error('Failed to save settings:', err);
      alert('Error saving settings');
    } finally {
      setLoading(false);
    }
  };

  if (!settings) return <div className="p-6">Loading settings...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-600">Manage system configurations</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - School Info and Academic Settings */}
          <div className="lg:col-span-2 space-y-6">
            {/* School Information Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">School Information</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={settings.schoolInfo.name}
                      onChange={(e) => setSettings({
                        ...settings,
                        schoolInfo: { ...settings.schoolInfo, name: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">School Code</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={settings.schoolInfo.code}
                      onChange={(e) => setSettings({
                        ...settings,
                        schoolInfo: { ...settings.schoolInfo, code: e.target.value }
                      })}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={settings.schoolInfo.address}
                    onChange={(e) => setSettings({
                      ...settings,
                      schoolInfo: { ...settings.schoolInfo, address: e.target.value }
                    })}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={settings.schoolInfo.phone}
                      onChange={(e) => setSettings({
                        ...settings,
                        schoolInfo: { ...settings.schoolInfo, phone: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={settings.schoolInfo.email}
                      onChange={(e) => setSettings({
                        ...settings,
                        schoolInfo: { ...settings.schoolInfo, email: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={settings.schoolInfo.website}
                      onChange={(e) => setSettings({
                        ...settings,
                        schoolInfo: { ...settings.schoolInfo, website: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Academic Settings Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Academic Settings</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={settings.academic.year}
                      onChange={(e) => setSettings({
                        ...settings,
                        academic: { ...settings.academic, year: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Grading System</label>
                    <select 
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={settings.academic.gradingSystem}
                      onChange={(e) => setSettings({
                        ...settings,
                        academic: { ...settings.academic, gradingSystem: e.target.value }
                      })}
                    >
                      <option>Letter Grades (A-F)</option>
                      <option>Percentage</option>
                      <option>GPA (4.0 scale)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Theme and Account Settings */}
          <div className="space-y-6">
            {/* Theme Preferences Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Theme Preferences</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Color Theme</label>
                  <div className="flex space-x-2">
                    <button className="w-8 h-8 rounded-full bg-blue-500 border-2 border-blue-600"></button>
                    <button className="w-8 h-8 rounded-full bg-green-500 border-2 border-gray-300"></button>
                    <button className="w-8 h-8 rounded-full bg-purple-500 border-2 border-gray-300"></button>
                    <button className="w-8 h-8 rounded-full bg-red-500 border-2 border-gray-300"></button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Appearance</label>
                  <div className="flex space-x-4">
                    <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium border border-blue-200">
                      Light
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200">
                      Dark
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium border border-gray-200">
                      System
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Account Settings Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Account Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-lg">
                      {settings.account.name?.[0]?.toUpperCase() || 'A'}
                    </div>
                    <button className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                      </svg>
                    </button>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Change Photo</p>
                    <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size 2MB</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={settings.account.name}
                    onChange={(e) => setSettings({
                      ...settings,
                      account: { ...settings.account, name: e.target.value }
                    })}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={settings.account.email}
                    onChange={(e) => setSettings({
                      ...settings,
                      account: { ...settings.account, email: e.target.value }
                    })}
                  />
                </div>
              </div>
            </div>
            
            {/* Save Preferences Button */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-100">Save Preferences</h2>
              <button
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium disabled:opacity-50 transition-colors"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Save All Changes'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;