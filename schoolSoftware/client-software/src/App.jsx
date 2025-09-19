import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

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
import Login from './pages/Login';
// import Signup from './pages/Signup';

function App() {
  const [admin, setAdmin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(true);

  useEffect(() => {
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    // Check for existing token
    const token = localStorage.getItem('adminToken');
    if (token) {
      axios.get('http://localhost:5000/api/settings', { 
        headers: { Authorization: `Bearer ${token}` } 
      })
      .then(res => {
        setAdmin({ 
          name: res.data.account.name, 
          email: res.data.account.email, 
          avatar: res.data.account.avatar,
          token 
        });
        setTheme(res.data.theme.appearance);
      })
      .catch(err => {
        localStorage.removeItem('adminToken');
        setAdmin(null);
      })
      .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!admin) {
    return showLogin && (
      <Login setAdmin={setAdmin} setShowLogin={setShowLogin} />
    );
}


  // if (!admin) {
  //   return showLogin ? (
  //     <Login setAdmin={setAdmin} setShowLogin={setShowLogin} />
  //      ) 
  //   // ) : (
  //   //   <Signup setAdmin={setAdmin} setShowLogin={setShowLogin} />
  //   // );
  // }

  return (
    <Router>
      <div className="flex h-screen bg-[#F9FAF9] dark:bg-dark-bg">
        <Sidebar 
          admin={admin} 
          theme={theme} 
          setTheme={setTheme}
          isMobileMenuOpen={sidebarOpen} 
          setIsMobileMenuOpen={setSidebarOpen} 
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header admin={admin} theme={theme} setTheme={setTheme} />
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/teachers" element={<Teachers />} />
              <Route path="/classes" element={<Classes />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/grades" element={<Grades />} />
              <Route path="/marksheet" element={<Marksheet />} />
              <Route path="/settings" element={
                <Settings admin={admin} setAdmin={setAdmin} theme={theme} setTheme={setTheme} />
              } />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;