
import React, { useState } from 'react';
import { TEACHER_CREDENTIALS, CR_CREDENTIALS } from '../constants';
import { User, UserRole } from '../types';
import Logo from './Logo';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (username === TEACHER_CREDENTIALS.username && password === TEACHER_CREDENTIALS.password) {
      onLogin({
        username,
        role: UserRole.TEACHER,
        displayName: 'Dr. Cyber (Class Teacher)'
      });
    } else if (username === CR_CREDENTIALS.username && password === CR_CREDENTIALS.password) {
      onLogin({
        username,
        role: UserRole.REPRESENTATIVE,
        displayName: 'CYS Class Rep'
      });
    } else {
      setError('Login Failed: Invalid Username or Password');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center font-sans overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://www.sonacas.edu.in/images/slider/banner-1.jpg" 
          alt="Sona College of Arts and Science Campus" 
          className="w-full h-full object-cover brightness-[0.25] md:brightness-[0.3] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/90 to-cyan-950/30"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-10"></div>
      </div>

      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-stretch justify-center relative z-10 m-3 sm:m-6 shadow-2xl rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 backdrop-blur-sm">
        
        <div className="hidden lg:flex flex-col flex-1 p-16 justify-center bg-slate-900/40 border-r border-white/5 relative overflow-hidden">
          <div className="absolute -bottom-20 -left-20 opacity-10 pointer-events-none rotate-12">
            <Logo size="lg" />
          </div>

          <div className="relative z-10">
            <Logo size="lg" className="mb-8 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]" />
            <h1 className="text-7xl font-black text-white tracking-tighter italic leading-none">
              CYBER<span className="text-cyan-500">SOFT</span>
            </h1>
            <div className="h-1.5 w-24 bg-cyan-500 mt-4 rounded-full"></div>
            <p className="text-cyan-400 font-mono text-sm tracking-[0.4em] mt-6 uppercase font-black">Attendance Management System</p>
            
            <div className="mt-16 space-y-10">
              <div className="flex items-center space-x-6 group">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-cyan-500/50 transition-all duration-500">
                  <i className="fas fa-user-tie text-3xl text-cyan-500 group-hover:scale-110 transition-transform"></i>
                </div>
                <div>
                  <h3 className="text-white text-xl font-bold">Class Teacher</h3>
                  <p className="text-slate-400 text-sm">View and verify attendance records.</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 group">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-blue-500/50 transition-all duration-500">
                  <i className="fas fa-user-graduate text-3xl text-blue-500 group-hover:scale-110 transition-transform"></i>
                </div>
                <div>
                  <h3 className="text-white text-xl font-bold">Class Representative</h3>
                  <p className="text-slate-400 text-sm">Mark daily subject attendance.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto relative z-10 pt-10 border-t border-white/5">
            <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">Institution</p>
            <p className="text-lg text-white font-black leading-tight">SONA COLLEGE OF ARTS & SCIENCE</p>
            <p className="text-sm text-cyan-600 font-bold italic">Salem, Tamil Nadu</p>
          </div>
        </div>

        <div className="w-full lg:w-[480px] bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-10 lg:p-20 flex flex-col justify-center">
          <div className="lg:hidden flex flex-col items-center mb-8 text-center">
             <Logo size="md" className="mb-4 scale-90" />
             <h2 className="text-3xl font-black text-white italic tracking-tighter">CYBER SOFT</h2>
             <p className="text-cyan-500 text-[10px] font-bold uppercase tracking-widest mt-1">Sona College of Arts & Science</p>
          </div>

          <div className="mb-8 lg:mb-12">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 tracking-tight uppercase">Login</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">Enter your credentials to access the attendance portal.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5 sm:space-y-7">
            <div className="space-y-1.5 sm:space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Username</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <i className="fas fa-user text-slate-600 group-focus-within:text-cyan-400 transition-colors text-sm"></i>
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl sm:rounded-2xl py-4 sm:py-5 pl-11 pr-4 text-white placeholder:text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500/40 transition-all text-sm font-medium"
                  placeholder="Enter Username"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <i className="fas fa-lock text-slate-600 group-focus-within:text-cyan-400 transition-colors text-sm"></i>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl sm:rounded-2xl py-4 sm:py-5 pl-11 pr-4 text-white placeholder:text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500/40 transition-all text-sm font-medium"
                  placeholder="Enter Password"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] sm:text-xs py-3 sm:py-4 px-4 sm:px-5 rounded-xl sm:rounded-2xl flex items-center animate-pulse">
                <i className="fas fa-exclamation-circle mr-3"></i>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white font-black py-4 sm:py-5 rounded-xl sm:rounded-2xl shadow-[0_10px_30px_rgba(8,145,178,0.3)] transition-all transform active:scale-[0.98] uppercase tracking-[0.2em] text-xs sm:text-sm"
            >
              Sign In
            </button>
          </form>

          <div className="mt-10 sm:mt-16 text-center">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Secure Connection</span>
            </div>
            <p className="mt-4 sm:mt-6 text-[8px] sm:text-[9px] text-slate-600 uppercase font-medium">
              Cyber Security Department &copy; {new Date().getFullYear()} SONA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
