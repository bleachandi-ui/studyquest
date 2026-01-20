import React from 'react';
import { Quest } from '../types';
import { Calculator, Microscope, ScrollText, Globe, Palette, BookOpen, Lock, Play } from 'lucide-react';

interface QuestCardProps {
  quest: Quest;
  onClick: (quest: Quest) => void;
  compact?: boolean;
}

const QuestCard: React.FC<QuestCardProps> = ({ quest, onClick, compact = false }) => {
  const getIcon = () => {
    const className = "w-6 h-6 text-white";
    switch (quest.icon) {
      case 'math': return <Calculator className={className} />;
      case 'science': return <Microscope className={className} />;
      case 'history': return <ScrollText className={className} />;
      case 'geography': return <Globe className={className} />;
      case 'art': return <Palette className={className} />;
      default: return <BookOpen className={className} />;
    }
  };

  const getColors = () => {
     switch (quest.icon) {
      case 'math': return { bg: 'bg-blue-500', shadow: 'shadow-blue-200' };
      case 'science': return { bg: 'bg-emerald-500', shadow: 'shadow-emerald-200' };
      case 'history': return { bg: 'bg-amber-500', shadow: 'shadow-amber-200' };
      case 'geography': return { bg: 'bg-teal-500', shadow: 'shadow-teal-200' };
      case 'art': return { bg: 'bg-rose-500', shadow: 'shadow-rose-200' };
      default: return { bg: 'bg-indigo-500', shadow: 'shadow-indigo-200' };
    }
  }

  const colors = getColors();

  return (
    <button 
      onClick={() => onClick(quest)}
      className={`w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg hover:shadow-orange-100/50 hover:scale-[1.01] transition-all duration-200 border-b-4 border-slate-50 text-left mb-3 group relative overflow-hidden flex items-center gap-4 ${quest.status === 'completed' ? 'opacity-70' : ''}`}
    >
      <div className={`w-14 h-14 rounded-2xl ${colors.bg} shadow-lg ${colors.shadow} flex items-center justify-center shrink-0 transform group-hover:rotate-6 transition-transform duration-300`}>
        {getIcon()}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-slate-800 truncate pr-2 text-lg">{quest.title}</h3>
        </div>
        {!compact && <p className="text-slate-500 text-sm mb-2 truncate">{quest.subtitle}</p>}
        
        <div className="flex items-center justify-between mt-1">
          {quest.status === 'in-progress' && quest.totalSteps ? (
             <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
               <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                 <div className={`h-full ${colors.bg}`} style={{ width: `${(quest.completedSteps || 0) / quest.totalSteps * 100}%` }}></div>
               </div>
               {quest.completedSteps}/{quest.totalSteps}
             </div>
          ) : (
            <span className={`text-xs font-bold px-2 py-1 rounded-md ${quest.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
              {quest.status === 'completed' ? 'Completed' : 'Start Now'}
            </span>
          )}
           <span className="font-extrabold text-amber-500 text-sm whitespace-nowrap bg-amber-50 px-2 py-1 rounded-lg">+{quest.xp} XP</span>
        </div>
      </div>
      
      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white p-2 rounded-full shadow-xl translate-x-4 group-hover:translate-x-0 duration-300">
        <Play className="w-4 h-4 fill-current" />
      </div>
    </button>
  );
};

export default QuestCard;