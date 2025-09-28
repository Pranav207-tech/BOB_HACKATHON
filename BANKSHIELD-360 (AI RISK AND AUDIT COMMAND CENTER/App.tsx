
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import StressTest from './pages/StressTest';
import NpaMonitor from './pages/NpaMonitor';
import SmartAudit from './pages/SmartAudit';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import LoginPage from './pages/LoginPage';
import LoanDetail from './pages/LoanDetail';
import { User } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for a logged-in user in localStorage on initial load
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (user: User) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentUser(user);
  };
  
  const handleUserUpdate = (updatedUser: User) => {
    // Update local storage for persistence
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    // Update local storage list of all users
    const allUsers = JSON.parse(localStorage.getItem('bankShieldUsers') || '[]');
    const userIndex = allUsers.findIndex((u: User) => u.email === updatedUser.email);
    if(userIndex > -1) {
        allUsers[userIndex] = { ...allUsers[userIndex], name: updatedUser.name, role: updatedUser.role };
        localStorage.setItem('bankShieldUsers', JSON.stringify(allUsers));
    }
    setCurrentUser(updatedUser);
  };


  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }
  
  return (
    <HashRouter>
      <div className="flex h-screen bg-background font-sans text-on-surface">
        <Sidebar onLogout={handleLogout} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header user={currentUser} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/stress-test" element={<StressTest />} />
              <Route path="/npa-monitor" element={<NpaMonitor />} />
              <Route path="/npa-monitor/:loanId" element={<LoanDetail />} />
              <Route path="/smart-audit" element={<SmartAudit />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings user={currentUser} onUserUpdate={handleUserUpdate} />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
