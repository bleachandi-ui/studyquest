
import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw, Plus, Lock, Bell, CheckCircle2, AlertTriangle } from 'lucide-react';
import { StudySession } from '../types';

const FocusView = () => {
  const [sessions, setSessions] = useState<StudySession[]>([
    { id: '1', durationMinutes: 25, subject: 'Math Review', completed: false },
    { id: '2', durationMinutes: 45, subject: 'History Reading', completed: false }
  ]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [appBlockerEnabled, setAppBlockerEnabled] = useState(false);
  const [reminderEnabled, setReminderEnabled] = useState(false);

  useEffect(() => {
    let interval: number;
    if (isTimerRunning && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      if (activeSessionId) {
        setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, completed: true } : s));
        setActiveSessionId(null);
        // Play sound or notify
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, activeSessionId]);

  const startSession = (session: StudySession) => {
    setActiveSessionId(session.id);
    setTimeLeft(session.durationMinutes * 60);
    setIsTimerRunning(true);
  };

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const addSession = () => {
    const newSession: StudySession = {
      id: Date.now().toString(),
      durationMinutes: 25,
      subject: 'New Study Block',
      completed: false
    };
    setSessions([...sessions, newSession]);
  };

  return (
    <div className="px-6 pb-32 animate-in fade-in duration-500">
      <header className="pt-8 pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-[#5D4037]">Focus Mode</h1>
          <p className="text-slate-500">Manage your study windows</p>
        </div>
      </header>

      {/* Main Timer Display */}
      <div className="bg-[#1A1A1A] rounded-[32px] p-8 text-center text-white shadow-2xl shadow-slate-300 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-[90px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 rounded-full blur-[90px] opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="text-sm font-bold text-orange-200 uppercase tracking-widest mb-4">
            {activeSessionId ? sessions.find(s => s.id === activeSessionId)?.subject : 'Ready to Start'}
          </div>
          <div className="text-[5rem] font-black font-mono tracking-tighter mb-8 leading-none">
            {formatTime(timeLeft)}
          </div>
          
          <div className="flex justify-center gap-4">
            <button 
              onClick={toggleTimer}
              disabled={!activeSessionId && timeLeft === 0}
              className="w-20 h-20 bg-white text-[#1A1A1A] rounded-full flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50 shadow-xl"
            >
              {isTimerRunning ? <Pause className="fill-current w-8 h-8" /> : <Play className="fill-current ml-1 w-8 h-8" />}
            </button>
            <button 
              onClick={() => { setIsTimerRunning(false); setTimeLeft(activeSessionId ? sessions.find(s => s.id === activeSessionId)!.durationMinutes * 60 : 0); }}
              className="w-20 h-20 bg-white/10 text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-colors backdrop-blur-md"
            >
              <RefreshCw className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>

      {/* Settings Toggles */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-8 flex flex-col gap-6">
        
        {/* App Blocker */}
        <div className="flex items-start justify-between">
           <div className="flex items-start gap-4">
             <div className="p-3 bg-rose-100 text-rose-500 rounded-2xl"><Lock className="w-6 h-6" /></div>
             <div>
               <span className="font-bold text-slate-800 text-lg block">App Blocker</span>
               <span className="text-xs text-slate-400 font-medium max-w-[180px] block leading-relaxed mt-1">
                 Automatically block distractions after 10 min break.
               </span>
             </div>
           </div>
           <button 
             onClick={() => setAppBlockerEnabled(!appBlockerEnabled)}
             className={`w-14 h-8 rounded-full transition-colors relative mt-2 ${appBlockerEnabled ? 'bg-rose-500' : 'bg-slate-200'}`}
           >
             <div className={`w-6 h-6 bg-white rounded-full absolute top-1 shadow-sm transition-transform ${appBlockerEnabled ? 'left-[26px]' : 'left-1'}`}></div>
           </button>
        </div>
        
        <div className="h-px bg-slate-50 w-full"></div>

        {/* Reminders */}
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-4">
             <div className="p-3 bg-amber-100 text-amber-500 rounded-2xl"><Bell className="w-6 h-6" /></div>
             <div>
               <span className="font-bold text-slate-800 text-lg block">Break Reminders</span>
               <span className="text-xs text-slate-400 font-medium">Get notified when study block ends.</span>
             </div>
           </div>
           <button 
             onClick={() => setReminderEnabled(!reminderEnabled)}
             className={`w-14 h-8 rounded-full transition-colors relative ${reminderEnabled ? 'bg-amber-500' : 'bg-slate-200'}`}
           >
             <div className={`w-6 h-6 bg-white rounded-full absolute top-1 shadow-sm transition-transform ${reminderEnabled ? 'left-[26px]' : 'left-1'}`}></div>
           </button>
        </div>
      </div>

      {/* Session List */}
      <section>
        <div className="flex justify-between items-center mb-4 px-1">
          <h2 className="text-xl font-bold text-[#5D4037]">Study Plan</h2>
          <button 
            onClick={addSession} 
            className="text-white bg-[#1A1A1A] px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-black transition-colors"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
        <div className="space-y-3">
          {sessions.map(session => (
            <div 
              key={session.id} 
              className={`p-4 rounded-2xl border flex justify-between items-center transition-all ${
                session.completed 
                  ? 'bg-slate-50 border-slate-100 opacity-60' 
                  : activeSessionId === session.id
                    ? 'bg-orange-50 border-orange-200 ring-2 ring-orange-100'
                    : 'bg-white border-slate-100 hover:border-orange-200 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => startSession(session)}
                  disabled={session.completed || activeSessionId === session.id}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                    session.completed ? 'bg-emerald-100 text-emerald-500' : 'bg-slate-100 text-slate-400 hover:bg-orange-100 hover:text-orange-500'
                  }`}
                >
                  {session.completed ? <CheckCircle2 className="w-6 h-6" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>
                <div>
                  <h3 className={`font-bold text-lg ${session.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                    {session.subject}
                  </h3>
                  <span className="text-xs text-slate-400 font-bold bg-slate-100 px-2 py-0.5 rounded-md">{session.durationMinutes} min</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FocusView;
