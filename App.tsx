
import React, { useState, useEffect } from 'react';
import { User, UserRole, AttendanceRecord } from './types';
import Login from './components/Login';
import Navbar from './components/Navbar';
import AttendanceTracker from './components/AttendanceTracker';
import TeacherDashboard from './components/TeacherDashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  // Initialize and load data from localStorage
  useEffect(() => {
    const savedRecords = localStorage.getItem('cys_attendance_records');
    if (savedRecords) {
      try {
        setRecords(JSON.parse(savedRecords));
      } catch (e) {
        console.error('Failed to parse attendance records', e);
      }
    }

    const savedUser = localStorage.getItem('cys_current_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse user session', e);
      }
    }
  }, []);

  // Save records to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cys_attendance_records', JSON.stringify(records));
  }, [records]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('cys_current_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cys_current_user');
  };

  const saveAttendance = (newRecord: AttendanceRecord) => {
    setRecords(prev => [newRecord, ...prev]);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col pb-6 sm:pb-12 bg-[#020617]">
      <Navbar user={user} onLogout={handleLogout} />
      
      <main className="flex-grow container mx-auto mt-2 sm:mt-4 px-1 sm:px-4">
        {user.role === UserRole.REPRESENTATIVE ? (
          <AttendanceTracker user={user} onSave={saveAttendance} />
        ) : (
          <TeacherDashboard records={records} />
        )}
      </main>

      <footer className="mt-8 py-6 sm:py-8 text-center text-slate-600 border-t border-white/5 bg-black/20">
        <p className="text-[8px] sm:text-xs font-bold uppercase tracking-widest px-4">&copy; {new Date().getFullYear()} Cyber Security Department | Sona College of Arts and Science</p>
        <p className="mt-1.5 text-[7px] sm:text-[10px] opacity-40 font-mono">SECURE ATTENDANCE ARCHITECTURE V2.0</p>
      </footer>
    </div>
  );
};

export default App;
