import React from 'react';
import { ArrowRight, Sparkles, BookOpen, Brain, Zap } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#5D4037] flex flex-col relative overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-200 rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-200 rounded-full blur-[80px] opacity-20 translate-y-1/2 -translate-x-1/3"></div>

      <header className="p-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-rose-400 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">Q</div>
          <span className="font-extrabold text-xl tracking-tight">StudyQuest</span>
        </div>
        <button className="text-sm font-semibold text-slate-500 hover:text-orange-500 transition-colors">Log In</button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center relative z-10 max-w-lg mx-auto w-full">
        <div className="mb-8 relative">
           <div className="absolute -top-6 -right-6 animate-bounce delay-700">
             <Sparkles className="text-amber-400 w-8 h-8" />
           </div>
           <div className="w-24 h-24 bg-white rounded-3xl shadow-xl shadow-orange-100 flex items-center justify-center mb-6 mx-auto rotate-3 hover:rotate-6 transition-transform duration-500">
              <Brain className="w-12 h-12 text-rose-500" />
           </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
          Master Your Studies <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-500">Playfully.</span>
        </h1>
        <p className="text-lg text-[#8D6E63] mb-10 font-medium leading-relaxed">
          Turn your daily learning into an epic adventure. Track progress, complete quests, and unlock your potential.
        </p>

        <button 
          onClick={onStart}
          className="w-full bg-[#1A1A1A] text-white p-5 rounded-2xl font-bold text-lg shadow-2xl hover:bg-black hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group"
        >
          <span>Start Your Study Quest</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="mt-12 grid grid-cols-3 gap-4 w-full opacity-80">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600"><Zap className="w-5 h-5 fill-current" /></div>
            <span className="text-xs font-bold text-[#8D6E63]">Gamified</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600"><Brain className="w-5 h-5" /></div>
            <span className="text-xs font-bold text-[#8D6E63]">AI Powered</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"><BookOpen className="w-5 h-5" /></div>
            <span className="text-xs font-bold text-[#8D6E63]">Effective</span>
          </div>
        </div>
      </main>
      
      <footer className="p-6 text-center text-xs text-[#BCAAA4] relative z-10">
        © 2024 StudyQuest. Learning Reimagined.
      </footer>
    </div>
  );
};

export default LandingPage;