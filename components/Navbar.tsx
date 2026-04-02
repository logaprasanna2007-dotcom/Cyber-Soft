
import React from 'react';
import { User, UserRole } from '../types';
import Logo from './Logo';

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <nav className="bg-slate-900/80 backdrop-blur-md border-b border-white/5 px-3 sm:px-4 py-3 sm:py-4 sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Logo size="sm" className="scale-75 sm:scale-100" />
          <div className="block sm:block">
            <h1 className="font-black text-sm sm:text-xl leading-tight text-white tracking-tighter italic uppercase">
              CYBER<span className="text-cyan-500">SOFT</span>
            </h1>
            <p className="text-[7px] sm:text-[10px] text-slate-500 font-bold uppercase tracking-widest truncate max-w-[120px] sm:max-w-none">Sona College of Arts & Science</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 sm:space-x-6">
          <div className="text-right hidden xs:block">
            <span className="block text-[10px] sm:text-sm font-black text-white uppercase tracking-tight truncate max-w-[100px] sm:max-w-none">{user.displayName}</span>
            <span className={`text-[7px] sm:text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${
              user.role === UserRole.TEACHER 
                ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' 
                : 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20'
            }`}>
              {user.role === UserRole.TEACHER ? 'TEACHER' : 'REP'}
            </span>
          </div>
          
          <button
            onClick={onLogout}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-950 border border-white/5 rounded-lg sm:rounded-xl flex items-center justify-center text-slate-500 hover:text-red-500 hover:border-red-500/30 transition-all group active:scale-90"
            title="Logout"
          >
            <i className="fas fa-power-off text-xs sm:text-base group-hover:scale-110 transition-transform"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
