import React, { useState } from 'react';
import { Search, Calculator, Microscope, ScrollText, Globe, Palette, BookOpen, ChevronRight } from 'lucide-react';
import { Quest, TOPICS } from '../types';
import QuestCard from './QuestCard';

interface QuestLibraryProps {
  onStartQuest: (quest?: Quest, topic?: string) => void;
  quests: Quest[];
}

const QuestLibrary: React.FC<QuestLibraryProps> = ({ onStartQuest, quests }) => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const topics = [
    { id: 'math', name: 'Mathematics', icon: <Calculator className="w-5 h-5" />, color: 'bg-blue-100 text-blue-600' },
    { id: 'science', name: 'Science', icon: <Microscope className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-600' },
    { id: 'history', name: 'History', icon: <ScrollText className="w-5 h-5" />, color: 'bg-amber-100 text-amber-600' },
    { id: 'geography', name: 'Geography', icon: <Globe className="w-5 h-5" />, color: 'bg-teal-100 text-teal-600' },
    { id: 'art', name: 'Arts', icon: <Palette className="w-5 h-5" />, color: 'bg-rose-100 text-rose-600' },
    { id: 'general', name: 'General', icon: <BookOpen className="w-5 h-5" />, color: 'bg-indigo-100 text-indigo-600' },
  ];

  const filteredQuests = selectedTopic 
    ? quests.filter(q => q.topic?.toLowerCase().includes(selectedTopic.toLowerCase()) || q.icon === selectedTopic)
    : quests;

  return (
    <div className="px-6 pb-32 animate-in slide-in-from-right duration-500">
      <header className="pt-8 pb-6">
        <h1 className="text-3xl font-extrabold text-[#5D4037] mb-2">Explore</h1>
        <p className="text-slate-500">Choose a topic to master today</p>
      </header>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search for topics or quests..." 
          className="w-full bg-white pl-12 pr-4 py-4 rounded-2xl shadow-sm border border-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-200 text-slate-700"
        />
      </div>

      {/* Topics Grid */}
      <section className="mb-8">
        <h2 className="font-bold text-[#5D4037] mb-4">Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {topics.map(topic => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(selectedTopic === topic.id ? null : topic.id)}
              className={`p-4 rounded-xl flex items-center gap-3 transition-all ${
                selectedTopic === topic.id 
                  ? 'bg-slate-800 text-white shadow-lg' 
                  : 'bg-white hover:bg-slate-50 border border-slate-100 shadow-sm'
              }`}
            >
              <div className={`p-2 rounded-lg ${selectedTopic === topic.id ? 'bg-white/20 text-white' : topic.color}`}>
                {topic.icon}
              </div>
              <span className="font-bold text-sm">{topic.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Quests List */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-[#5D4037]">{selectedTopic ? 'Topic Quests' : 'All Quests'}</h2>
        </div>
        <div className="space-y-4">
          {filteredQuests.length > 0 ? filteredQuests.map(quest => (
            <QuestCard 
              key={quest.id} 
              quest={quest} 
              onClick={() => onStartQuest(quest)} 
            />
          )) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-200">
              <p className="text-slate-400">No quests found for this topic.</p>
              <button 
                onClick={() => onStartQuest(undefined, selectedTopic || 'General Knowledge')}
                className="mt-4 text-orange-500 font-bold text-sm hover:underline"
              >
                Generate an AI Quiz for {selectedTopic || 'this'}
              </button>
            </div>
          )}
        </div>
        
        {/* Custom Generate Button */}
        <button 
           onClick={() => onStartQuest(undefined, "Random Topic")}
           className="w-full mt-6 py-4 border-2 border-dashed border-slate-300 rounded-2xl text-slate-400 font-bold hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50 transition-colors flex items-center justify-center gap-2"
        >
          <span>Can't find what you need?</span>
          <span className="underline">Generate Custom Quest</span>
        </button>
      </section>
    </div>
  );
};

export default QuestLibrary;