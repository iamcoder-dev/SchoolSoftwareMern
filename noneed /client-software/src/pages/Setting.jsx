const Settings = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#111827]">Settings</h2>
          <p className="text-sm text-[#6B7280]">Manage system configurations</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium text-[#111827] mb-4">School Information</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">School Name</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    defaultValue="Greenwood High School"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">School Code</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    defaultValue="GHS1234"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Address</label>
                <textarea 
                  rows={3}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  defaultValue="123 Education Street, Learning City"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">Phone</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    defaultValue="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    defaultValue="info@greenwood.edu"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">Website</label>
                  <input 
                    type="url" 
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    defaultValue="www.greenwood.edu"
                  />
                </div>
              </div>
              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end">
                <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium text-[#111827] mb-4">Academic Settings</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">Academic Year</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                    defaultValue="2023-2024"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">Grading System</label>
                  <select className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent">
                    <option>Letter Grades (A-F)</option>
                    <option>Percentage</option>
                    <option>GPA (4.0 scale)</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end">
                <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium text-[#111827] mb-4">Theme Preferences</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Color Theme</label>
                <div className="flex space-x-3">
                  <button className="w-10 h-10 rounded-full bg-[#10B981] border-2 border-[#10B981]"></button>
                  <button className="w-10 h-10 rounded-full bg-blue-500 border-2 border-[#E5E7EB]"></button>
                  <button className="w-10 h-10 rounded-full bg-purple-500 border-2 border-[#E5E7EB]"></button>
                  <button className="w-10 h-10 rounded-full bg-red-500 border-2 border-[#E5E7EB]"></button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Appearance</label>
                <div className="flex space-x-3">
                  <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium">
                    Light
                  </button>
                  <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
                    Dark
                  </button>
                  <button className="px-4 py-2 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
                    System
                  </button>
                </div>
              </div>
              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end">
                <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium">
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium text-[#111827] mb-4">Account Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-[#E5E7EB] flex items-center justify-center">
                  <span className="text-2xl text-[#374151]">AD</span>
                </div>
                <div>
                  <button className="px-3 py-1 bg-[#E5E7EB] text-[#374151] rounded-lg text-sm font-medium">
                    Change Photo
                  </button>
                  <p className="text-xs text-[#6B7280] mt-1">JPG, GIF or PNG. Max size 2MB</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  defaultValue="Admin User"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  defaultValue="admin@school.edu"
                />
              </div>
              <div className="pt-4 border-t border-[#E5E7EB] flex justify-end">
                <button className="px-4 py-2 bg-[#10B981] text-white rounded-lg text-sm font-medium">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;