
import React from 'react';
import { Flame, Play, Loader2, Target, CalendarDays, ArrowRight } from 'lucide-react';
import { Quest } from '../types';
import QuestCard from './QuestCard';

interface DashboardProps {
  xp: number;
  level: number;
  streak: number;
  isLoading: boolean;
  quests: Quest[];
  onStartQuest: (quest?: Quest) => void;
  dailyProgress: number;
  dailyGoal: number;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  xp, level, streak, isLoading, quests, onStartQuest, dailyProgress, dailyGoal 
}) => {
  
  const levelProgress = (xp % 800) / 800 * 100;
  const dayProgressPct = Math.min((dailyProgress / dailyGoal) * 100, 100);

  return (
    <div className="px-6 space-y-8 pb-32 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <header className="pt-8 pb-2 flex justify-between items-end">
        <div>
          <h2 className="text-slate-500 font-semibold mb-1">Welcome back,</h2>
          <h1 className="text-3xl font-extrabold text-[#5D4037]">Ready to learn?</h1>
        </div>
      </header>

      {/* Progress Cards Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Daily Goal Card */}
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between h-36 relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-orange-400"></div>
          <div className="flex justify-between items-start mb-2">
             <Target className="w-6 h-6 text-orange-400" />
             <span className="text-xs font-bold text-slate-400 tracking-wider">TODAY</span>
          </div>
          <div>
            <span className="text-3xl font-black text-slate-800">{dailyProgress}</span>
            <span className="text-sm text-slate-400 font-medium"> / {dailyGoal} XP</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-orange-400 rounded-full transition-all duration-1000" style={{ width: `${dayProgressPct}%` }}></div>
          </div>
        </div>

        {/* Level Card */}
        <div className="bg-[#1A1A1A] p-4 rounded-3xl shadow-xl text-white flex flex-col justify-between h-36 relative overflow-hidden">
           <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-30"></div>
           <div className="flex justify-between items-start mb-2 relative z-10">
             <span className="text-xs font-bold text-slate-400 tracking-wider">LEVEL {level}</span>
             <div className="bg-white/10 p-1.5 rounded-lg"><CalendarDays className="w-4 h-4 text-white" /></div>
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold">Scholar</h3>
            <p className="text-xs text-slate-400">{xp % 800} / 800 XP to next level</p>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full mt-2 overflow-hidden relative z-10">
            <div className="h-full bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full transition-all duration-1000" style={{ width: `${levelProgress}%` }}></div>
          </div>
        </div>
      </div>

      {/* Streak Banner */}
      <div className="bg-orange-50 rounded-3xl p-5 flex items-center justify-between border border-orange-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center animate-pulse">
            <Flame className="w-6 h-6 text-orange-500 fill-orange-500" />
          </div>
          <div>
            <h3 className="font-bold text-[#5D4037] text-lg">{streak} Day Streak!</h3>
            <p className="text-xs text-orange-600 font-bold uppercase tracking-wide">Keep it up</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {[1,2,3].map(i => (
             <div key={i} className={`w-2.5 h-2.5 rounded-full ${i <= 1 ? 'bg-orange-400' : 'bg-orange-200'}`}></div>
          ))}
        </div>
      </div>

      {/* Main Action - Start Quest */}
      <section>
        <button 
          onClick={() => onStartQuest()}
          disabled={isLoading}
          className="w-full bg-[#1A1A1A] text-white p-6 rounded-3xl shadow-xl shadow-slate-200 flex items-center justify-between group hover:scale-[1.02] hover:shadow-2xl active:scale-95 transition-all duration-300"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
              {isLoading ? <Loader2 className="w-7 h-7 animate-spin text-white" /> : <Play className="w-7 h-7 text-white ml-1 fill-white" />}
            </div>
            <div className="text-left">
              <h3 className="font-bold text-xl">Quick Start</h3>
              <p className="text-slate-400 text-sm">Jump into a random topic</p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white text-[#1A1A1A] flex items-center justify-center transform group-hover:translate-x-1 transition-transform">
            <ArrowRight className="w-5 h-5" />
          </div>
        </button>
      </section>

      {/* Recommended Quests */}
      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-xl font-bold text-[#5D4037]">Today's Quests</h2>
          <button className="text-sm bg-orange-100 text-orange-600 px-3 py-1 rounded-lg font-bold hover:bg-orange-200 transition-colors">See all</button>
        </div>
        <div className="space-y-4">
          {quests.slice(0, 3).map(quest => (
            <QuestCard 
              key={quest.id} 
              quest={quest} 
              onClick={() => onStartQuest(quest)} 
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
