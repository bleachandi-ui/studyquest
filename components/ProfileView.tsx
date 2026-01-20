
import React from 'react';
import { Settings, Award, Star, TrendingUp, Shield, Zap } from 'lucide-react';

interface ProfileViewProps {
  xp: number;
  level: number;
  streak: number;
  studyPwr: number;
}

const ProfileView: React.FC<ProfileViewProps> = ({ xp, level, streak, studyPwr }) => {
  return (
    <div className="px-6 pb-32 animate-in fade-in duration-500">
      <header className="pt-8 pb-6 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-[#5D4037]">Profile</h1>
        <button className="p-3 bg-white rounded-full shadow-sm hover:bg-slate-50 text-slate-400 transition-colors">
          <Settings className="w-6 h-6" />
        </button>
      </header>

      {/* Avatar Section */}
      <div className="flex flex-col items-center mb-8 relative">
        <div className="absolute top-0 w-full h-32 bg-slate-100 rounded-3xl -z-10 mt-12"></div>
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-400 to-rose-400 p-1 shadow-2xl mb-4">
          <img 
            src="https://picsum.photos/200/200" 
            alt="Profile" 
            className="w-full h-full rounded-full object-cover border-4 border-white"
          />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Alex Student</h2>
        <span className="text-orange-600 font-bold bg-orange-100 px-4 py-1.5 rounded-full text-sm mt-2 border border-orange-200">Level {level} Scholar</span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <StatCard 
          icon={<Star className="w-5 h-5 fill-current" />} 
          value={xp} 
          label="XP Earned" 
          color="text-indigo-600" 
          bg="bg-indigo-50" 
        />
        <StatCard 
          icon={<TrendingUp className="w-5 h-5" />} 
          value={streak} 
          label="Day Streak" 
          color="text-orange-600" 
          bg="bg-orange-50" 
        />
        <StatCard 
          icon={<Zap className="w-5 h-5 fill-current" />} 
          value={studyPwr} 
          label="Study Pwr" 
          color="text-amber-500" 
          bg="bg-amber-50" 
        />
      </div>

      {/* Goals Section */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
        <h3 className="font-bold text-[#5D4037] mb-5 flex items-center gap-2 text-lg">
          <TargetIcon /> Monthly Goals
        </h3>
        <div className="space-y-6">
          <GoalItem title="Complete 10 Math Quests" progress={7} total={10} color="bg-blue-500" />
          <GoalItem title="Maintain 7 Day Streak" progress={5} total={7} color="bg-orange-500" />
          <GoalItem title="Earn 2000 XP" progress={1200} total={2000} color="bg-purple-500" />
        </div>
      </section>

      {/* Badges */}
      <section>
        <h3 className="font-bold text-[#5D4037] mb-4 text-lg">Achievements</h3>
        <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar">
           <Badge icon={<Award className="w-7 h-7 text-white" />} color="bg-yellow-400" label="Early Bird" />
           <Badge icon={<Shield className="w-7 h-7 text-white" />} color="bg-emerald-400" label="Protector" />
           <Badge icon={<Star className="w-7 h-7 text-white" />} color="bg-rose-400" label="Star Pupil" />
           <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center shrink-0 border-2 border-dashed border-slate-200">
             <span className="text-xs text-slate-400 font-bold text-center">Locked</span>
           </div>
        </div>
      </section>
    </div>
  );
};

const StatCard = ({ icon, value, label, color, bg }: { icon: React.ReactNode, value: number, label: string, color: string, bg: string }) => (
  <div className="bg-white p-3 py-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
     <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center ${color} mb-2`}>
       {icon}
     </div>
     <span className="text-lg font-black text-slate-800 leading-none mb-1">{value}</span>
     <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">{label}</span>
  </div>
)

const TargetIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
)

const GoalItem = ({ title, progress, total, color }: { title: string, progress: number, total: number, color: string }) => (
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="text-slate-700 font-bold">{title}</span>
      <span className="text-slate-400 font-bold">{progress}/{total}</span>
    </div>
    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full`} style={{ width: `${(progress / total) * 100}%` }}></div>
    </div>
  </div>
);

const Badge = ({ icon, color, label }: { icon: React.ReactNode, color: string, label: string }) => (
  <div className="flex flex-col items-center gap-2 shrink-0">
    <div className={`w-20 h-20 rounded-3xl ${color} shadow-lg shadow-gray-200 flex items-center justify-center transform hover:-translate-y-1 transition-transform duration-300`}>
      {icon}
    </div>
    <span className="text-xs font-bold text-slate-600">{label}</span>
  </div>
)

export default ProfileView;
