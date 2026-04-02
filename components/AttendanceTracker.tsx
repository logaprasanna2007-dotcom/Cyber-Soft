
import React, { useState } from 'react';
import { STUDENTS, SUBJECTS } from '../constants';
import { AttendanceRecord, User } from '../types';

interface AttendanceTrackerProps {
  user: User;
  onSave: (record: AttendanceRecord) => void;
}

const AttendanceTracker: React.FC<AttendanceTrackerProps> = ({ user, onSave }) => {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [presentRolls, setPresentRolls] = useState<Set<string>>(new Set(STUDENTS.map(s => s.rollNo)));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastMarked, setLastMarked] = useState<{subject: string, count: number} | null>(null);

  const toggleStudent = (rollNo: string) => {
    const newSet = new Set(presentRolls);
    if (newSet.has(rollNo)) {
      newSet.delete(rollNo);
    } else {
      newSet.add(rollNo);
    }
    setPresentRolls(newSet);
  };

  const handleSelectAll = (present: boolean) => {
    if (present) {
      setPresentRolls(new Set(STUDENTS.map(s => s.rollNo)));
    } else {
      setPresentRolls(new Set());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const record: AttendanceRecord = {
      id: crypto.randomUUID(),
      subject: selectedSubject,
      date: selectedDate,
      timestamp: Date.now(),
      presentStudents: Array.from(presentRolls),
      markedBy: user.username
    };

    setTimeout(() => {
      onSave(record);
      setLastMarked({ subject: selectedSubject, count: presentRolls.size });
      setIsSubmitting(false);
      setShowSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="max-w-4xl mx-auto py-6 sm:py-12 px-4">
        <div className="bg-slate-900/60 backdrop-blur-3xl rounded-[1.5rem] sm:rounded-[2rem] border-2 border-cyan-500 shadow-[0_0_50px_rgba(6,182,212,0.3)] p-8 sm:p-12 text-center animate-in fade-in zoom-in duration-500 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8 border-2 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
            <i className="fas fa-check-circle text-3xl sm:text-4xl text-cyan-400"></i>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white mb-2 sm:mb-4 italic tracking-tighter uppercase">Attendance Saved</h2>
          <p className="text-cyan-400 font-mono mb-8 sm:mb-10 text-sm sm:text-lg uppercase tracking-widest">
            {lastMarked?.subject}
            <br />
            <span className="text-white font-black text-2xl sm:text-3xl">{lastMarked?.count}</span> Present
          </p>
          <button
            onClick={() => setShowSuccess(false)}
            className="w-full sm:w-auto px-10 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-black rounded-xl transition-all shadow-xl uppercase tracking-widest border border-cyan-400/50 text-xs sm:text-sm"
          >
            Mark New Subject
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-8 px-3 sm:px-4 animate-in fade-in duration-700">
      <div className="bg-slate-900/30 backdrop-blur-3xl rounded-[1.5rem] sm:rounded-[2rem] border border-cyan-500/20 shadow-2xl p-5 sm:p-8 mb-8 cyber-grid">
        <header className="flex flex-col gap-6 mb-8 pb-6 border-b border-white/5">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 border border-cyan-500/30">
              <i className="fas fa-list-check text-lg sm:text-xl"></i>
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl font-black text-white italic tracking-tighter uppercase">Mark Attendance</h2>
              <p className="text-cyan-500 font-mono text-[8px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em]">CYS Attendance Portal</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
             <div className="flex-1">
                <label className="block text-[9px] sm:text-[10px] font-bold text-cyan-700 uppercase mb-1.5 ml-1 tracking-widest">Select Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-cyan-500/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 appearance-none font-mono"
                >
                  {SUBJECTS.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                </select>
             </div>
             <div className="sm:w-1/3">
                <label className="block text-[9px] sm:text-[10px] font-bold text-cyan-700 uppercase mb-1.5 ml-1 tracking-widest">Select Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-slate-950 border border-cyan-500/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-mono"
                />
             </div>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          <div className="bg-black/40 rounded-[1.2rem] sm:rounded-3xl border border-cyan-500/10 p-4 sm:p-6 shadow-inner">
            <div className="flex flex-col gap-4 mb-6 sm:mb-8 bg-slate-950/50 p-4 rounded-2xl border border-white/5">
              <div className="flex justify-around items-center px-2">
                <div className="text-center">
                   <p className="text-[9px] sm:text-[10px] text-cyan-700 uppercase font-black tracking-tighter mb-0.5">Present</p>
                   <p className="text-2xl sm:text-3xl font-black text-cyan-500 font-mono">{presentRolls.size.toString().padStart(2, '0')}</p>
                </div>
                <div className="w-px h-8 sm:h-10 bg-white/10 mx-2"></div>
                <div className="text-center">
                   <p className="text-[9px] sm:text-[10px] text-red-900 uppercase font-black tracking-tighter mb-0.5">Absent</p>
                   <p className="text-2xl sm:text-3xl font-black text-red-500 font-mono">{(STUDENTS.length - presentRolls.size).toString().padStart(2, '0')}</p>
                </div>
              </div>
              <div className="flex gap-2 sm:gap-3">
                <button type="button" onClick={() => handleSelectAll(true)} className="flex-1 px-2 py-2.5 bg-cyan-500/10 text-cyan-400 text-[8px] sm:text-[10px] font-black uppercase rounded-lg border border-cyan-500/30 hover:bg-cyan-500 hover:text-white transition-all">Select All</button>
                <button type="button" onClick={() => handleSelectAll(false)} className="flex-1 px-2 py-2.5 bg-red-500/10 text-red-500 text-[8px] sm:text-[10px] font-black uppercase rounded-lg border border-red-500/30 hover:bg-red-500 hover:text-white transition-all">Unselect All</button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-h-[50vh] sm:max-h-[55vh] overflow-y-auto pr-2 custom-scrollbar">
              {STUDENTS.map((student) => {
                const isPresent = presentRolls.has(student.rollNo);
                return (
                  <button
                    key={student.rollNo}
                    type="button"
                    onClick={() => toggleStudent(student.rollNo)}
                    className={`flex flex-col p-3 sm:p-4 rounded-xl border transition-all duration-300 relative group active:scale-[0.97] ${
                      isPresent 
                        ? 'bg-cyan-950/20 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.1)]' 
                        : 'bg-slate-950 border-white/5 grayscale opacity-60'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2 sm:mb-3">
                      <div className={`text-[8px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded ${isPresent ? 'bg-cyan-500 text-black' : 'bg-slate-800 text-slate-500'}`}>
                        {student.rollNo.slice(-3)}
                      </div>
                      <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${isPresent ? 'bg-cyan-500 animate-pulse shadow-[0_0_8px_rgba(6,182,212,1)]' : 'bg-slate-800'}`}></div>
                    </div>
                    <div className="text-left overflow-hidden">
                      <p className={`text-[10px] sm:text-[11px] font-black uppercase tracking-tight truncate ${isPresent ? 'text-white' : 'text-slate-600'}`}>{student.name}</p>
                      <p className={`text-[8px] font-mono mt-0.5 sm:mt-1 ${isPresent ? 'text-cyan-500' : 'text-slate-700'}`}>
                        {isPresent ? 'PRESENT' : 'ABSENT'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full relative group overflow-hidden bg-cyan-600 hover:bg-cyan-500 text-white font-black py-5 sm:py-6 rounded-2xl transition-all shadow-[0_0_30px_rgba(8,145,178,0.3)] disabled:opacity-50 border border-cyan-400/50 active:scale-[0.98]"
          >
            <div className="relative z-10 flex items-center justify-center space-x-3 sm:space-x-4 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[10px] sm:text-sm italic">
              {isSubmitting ? (
                <>
                  <i className="fas fa-circle-notch animate-spin"></i>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-cloud-upload"></i>
                  <span>Submit Records</span>
                </>
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AttendanceTracker;
