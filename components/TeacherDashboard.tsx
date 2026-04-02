
import React, { useMemo, useState, useEffect } from 'react';
import { AttendanceRecord } from '../types';
import { VISIBILITY_WINDOW_MS, STUDENTS } from '../constants';

interface TeacherDashboardProps {
  records: AttendanceRecord[];
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ records }) => {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(interval);
  }, []);

  const visibleRecords = useMemo(() => {
    return records.filter(record => (now - record.timestamp) <= VISIBILITY_WINDOW_MS)
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [records, now]);

  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-8 px-3 sm:px-4 animate-in fade-in duration-1000">
      <header className="mb-8 sm:mb-12 flex flex-col gap-6 border-b border-cyan-500/20 pb-8 sm:pb-10 relative">
        <div className="absolute top-0 left-0 w-16 sm:w-24 h-1 bg-cyan-500"></div>
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <h2 className="text-3xl sm:text-6xl font-black text-white italic tracking-tighter mb-1 sm:mb-2 uppercase">Attendance Feed</h2>
          <div className="flex items-center space-x-3 sm:space-x-4">
             <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-ping"></span>
                <span className="text-cyan-500 text-[8px] sm:text-[10px] font-black uppercase tracking-widest sm:tracking-[0.3em]">Live Feed</span>
             </div>
             <div className="h-3 w-px bg-white/10"></div>
             <p className="text-slate-500 font-mono text-[8px] sm:text-xs uppercase tracking-widest">12 Hour Window</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full max-w-lg mx-auto sm:mx-0">
          <div className="bg-slate-950/80 border border-cyan-500/20 p-4 sm:p-5 rounded-2xl text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-0.5 bg-cyan-500/30"></div>
             <p className="text-[8px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Recent Records</p>
             <p className="text-xl sm:text-3xl font-black text-white font-mono">{visibleRecords.length.toString().padStart(2, '0')}</p>
          </div>
          <div className="bg-slate-950/80 border border-green-500/20 p-4 sm:p-5 rounded-2xl text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-0.5 bg-green-500/30"></div>
             <p className="text-[8px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Status</p>
             <p className="text-xl sm:text-3xl font-black text-green-500 font-mono italic animate-pulse">ACTIVE</p>
          </div>
        </div>
      </header>

      {visibleRecords.length === 0 ? (
        <div className="bg-slate-900/10 backdrop-blur-3xl rounded-[2rem] sm:rounded-[3rem] border-2 border-dashed border-cyan-500/10 p-12 sm:p-24 text-center flex flex-col items-center">
          <div className="relative w-48 h-48 mb-8">
            {/* Animated Radar Idle Effect */}
            <div className="absolute inset-0 border border-cyan-500/20 rounded-full"></div>
            <div className="absolute inset-4 border border-cyan-500/10 rounded-full"></div>
            <div className="absolute inset-8 border border-cyan-500/5 rounded-full"></div>
            <div className="radar-sweep absolute inset-0"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fas fa-satellite-dish text-4xl text-cyan-500/50"></i>
            </div>
            {/* Blinking Dots representing 'searching' */}
            <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-ping delay-500"></div>
          </div>
          
          <h3 className="text-xl sm:text-3xl font-black text-white mb-3 sm:mb-4 tracking-tighter italic uppercase">Scanning for Records...</h3>
          <p className="text-slate-500 font-mono text-[10px] sm:text-sm max-w-xs sm:max-w-md mx-auto">
            The system is in idle-monitoring mode. No class records have been committed in the current 12-hour synchronization window.
          </p>
          <div className="mt-8 flex gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className={`w-1 h-1 bg-cyan-500 rounded-full animate-bounce`} style={{ animationDelay: `${i * 0.2}s` }}></div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {visibleRecords.map((record) => {
            const timeLeftMs = VISIBILITY_WINDOW_MS - (now - record.timestamp);
            const hoursLeft = Math.floor(timeLeftMs / (1000 * 60 * 60));
            const minsLeft = Math.floor((timeLeftMs % (1000 * 60 * 60)) / (1000 * 60));
            const isExpanded = expandedId === record.id;

            return (
              <div 
                key={record.id} 
                className={`relative group transition-all duration-300 ${isExpanded ? 'z-10' : ''}`}
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-full transition-colors ${isExpanded ? 'bg-cyan-500 shadow-[0_0_10px_cyan]' : 'bg-slate-800'}`}></div>
                
                <div className={`bg-slate-950/60 backdrop-blur-xl border-y border-r ${isExpanded ? 'border-cyan-500/50' : 'border-white/5'} rounded-r-2xl sm:rounded-r-3xl overflow-hidden shadow-2xl ml-1`}>
                  <div 
                    className="p-4 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-8 cursor-pointer active:bg-white/5"
                    onClick={() => setExpandedId(isExpanded ? null : record.id)}
                  >
                    <div className="flex items-center space-x-4 sm:space-x-6 w-full sm:w-auto">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center border shrink-0 transition-all duration-500 ${isExpanded ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.5)] border-white' : 'bg-black/50 border-cyan-500/20 text-cyan-500'}`}>
                        <i className={`fas ${isExpanded ? 'fa-folder-open' : 'fa-folder'} text-lg sm:text-2xl`}></i>
                      </div>
                      <div className="overflow-hidden">
                        <div className="flex items-center space-x-2 mb-0.5 sm:mb-1">
                           <span className="px-1.5 py-0.5 bg-cyan-950 text-cyan-500 text-[6px] sm:text-[8px] font-black rounded uppercase border border-cyan-500/30 shrink-0">Verified</span>
                           <h4 className="text-base sm:text-2xl font-black text-white uppercase tracking-tighter italic truncate">{record.subject}</h4>
                        </div>
                        <p className="text-[7px] sm:text-[10px] text-slate-500 font-mono flex items-center tracking-widest truncate">
                           <i className="fas fa-user-edit mr-1.5 opacity-30"></i> {record.markedBy}
                           <span className="mx-2 opacity-10">|</span>
                           <i className="fas fa-calendar mr-1.5 opacity-30"></i> {record.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 sm:gap-10 border-t border-white/5 sm:border-t-0 pt-3 sm:pt-0">
                      <div className="text-left sm:text-right">
                        <p className="text-[7px] sm:text-[10px] font-bold text-slate-600 uppercase mb-1 sm:mb-2 tracking-widest italic">Time Left</p>
                        <div className={`flex items-center justify-start sm:justify-end font-mono text-[10px] sm:text-xs font-black px-2 sm:px-3 py-1 rounded bg-black/40 border border-white/5 ${hoursLeft < 2 ? 'text-red-500' : 'text-cyan-400'}`}>
                           <i className="fas fa-clock mr-1.5 sm:mr-2 text-[8px] sm:text-[10px]"></i> {hoursLeft.toString().padStart(2, '0')}h {minsLeft.toString().padStart(2, '0')}m
                        </div>
                      </div>
                      
                      <div className="hidden sm:block h-10 sm:h-12 w-px bg-white/5"></div>
                      
                      <div className="flex items-center space-x-3 sm:space-x-5">
                         <div className="bg-black/60 px-4 sm:px-6 py-2 sm:py-3 border border-white/5 rounded-xl sm:rounded-2xl text-center">
                            <span className="text-xl sm:text-2xl font-black text-white font-mono">{record.presentStudents.length.toString().padStart(2, '0')}</span>
                            <span className="block text-[6px] sm:text-[8px] text-slate-500 uppercase font-black mt-0.5 sm:mt-1">Present</span>
                         </div>
                         <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-white/5 flex items-center justify-center transition-all duration-500 ${isExpanded ? 'rotate-180 bg-cyan-500 text-black border-white' : 'bg-slate-900 text-slate-600 group-hover:text-cyan-500'}`}>
                           <i className="fas fa-chevron-down text-xs sm:text-base"></i>
                         </div>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 sm:px-8 pb-8 sm:pb-10 pt-4 sm:pt-6 border-t border-cyan-500/20 bg-black/40 animate-in slide-in-from-top-4 duration-500">
                      <div className="flex items-center justify-between mb-6 sm:mb-8">
                        <div className="flex items-center space-x-2 sm:space-x-4">
                           <i className="fas fa-users text-cyan-900 text-sm sm:text-xl"></i>
                           <h5 className="text-[9px] sm:text-[11px] font-black text-cyan-600 uppercase tracking-[0.2em] sm:tracking-[0.4em]">Detailed Record</h5>
                        </div>
                        <div className="flex gap-4 sm:gap-6">
                           <div className="flex items-center space-x-1.5 sm:space-x-2 text-[8px] sm:text-[10px] font-black text-cyan-500 uppercase tracking-widest">
                              <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                              <span>P</span>
                           </div>
                           <div className="flex items-center space-x-1.5 sm:space-x-2 text-[8px] sm:text-[10px] font-black text-slate-700 uppercase tracking-widest">
                              <span className="w-1.5 h-1.5 bg-slate-800 rounded-full"></span>
                              <span>A</span>
                           </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-4">
                        {STUDENTS.map(student => {
                          const isPresent = record.presentStudents.includes(student.rollNo);
                          return (
                            <div 
                              key={student.rollNo}
                              className={`flex flex-col p-2 sm:p-3 rounded-lg sm:rounded-xl border transition-all duration-300 relative group ${
                                isPresent 
                                  ? 'bg-cyan-500/5 border-cyan-500/30' 
                                  : 'bg-slate-900/10 border-white/5 opacity-30'
                              }`}
                            >
                              <div className="flex justify-between items-center mb-1 sm:mb-2">
                                <span className="text-[7px] sm:text-[9px] font-mono text-slate-600">{student.rollNo.slice(-3)}</span>
                                {isPresent && <i className="fas fa-check-circle text-[8px] sm:text-[10px] text-cyan-500"></i>}
                              </div>
                              <span className={`text-[9px] sm:text-[11px] font-black truncate uppercase tracking-tighter ${isPresent ? 'text-white' : 'text-slate-600'}`}>
                                {student.name.split(' ')[0]}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      <div className="hidden sm:block fixed bottom-10 right-10 w-48 h-48 border-b-2 border-r-2 border-cyan-500/10 pointer-events-none -z-10"></div>
    </div>
  );
};

export default TeacherDashboard;
