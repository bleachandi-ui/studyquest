
import React, { useState } from 'react';
import { Home, Compass, User, BrainCircuit, ShoppingBag } from 'lucide-react';
import { Quest, ViewState, QuizData } from './types';
import { generateQuiz } from './services/geminiService';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';
import QuestLibrary from './components/QuestLibrary';
import FocusView from './components/FocusView';
import ProfileView from './components/ProfileView';
import QuizView from './components/QuizView';
import ShopView from './components/ShopView';

const App = () => {
  const [activeTab, setActiveTab] = useState<ViewState>(ViewState.LANDING);
  const [xp, setXp] = useState(450);
  const [level, setLevel] = useState(5);
  const [dailyProgress, setDailyProgress] = useState(150);
  const [dailyGoal] = useState(500);
  const [streak, setStreak] = useState(5);
  const [studyPwr, setStudyPwr] = useState(1200); // New Currency
  const [isLoading, setIsLoading] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<QuizData | null>(null);

  // Mock Data
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: '1',
      title: 'Algebra Basics',
      subtitle: 'Linear equations',
      xp: 100,
      totalSteps: 5,
      completedSteps: 2,
      status: 'in-progress',
      icon: 'math',
      color: 'blue',
      topic: 'Math'
    },
    {
      id: '2',
      title: 'Cell Biology',
      subtitle: 'Photosynthesis',
      xp: 75,
      status: 'not-started',
      icon: 'science',
      color: 'emerald',
      topic: 'Science'
    },
    {
      id: '3',
      title: 'Ancient Egypt',
      subtitle: 'Pharaohs and Pyramids',
      xp: 150,
      status: 'not-started',
      icon: 'history',
      color: 'amber',
      topic: 'History'
    },
    {
        id: '4',
        title: 'European Capitals',
        subtitle: 'Geography drill',
        xp: 50,
        status: 'completed',
        icon: 'geography',
        color: 'teal',
        topic: 'Geography'
    }
  ]);

  const handleStartQuest = async (quest?: Quest, topicOverride?: string) => {
    setIsLoading(true);
    const topic = topicOverride || (quest ? quest.subtitle : "General Knowledge");
    try {
      const quizData = await generateQuiz(topic);
      setActiveQuiz(quizData);
      setActiveTab(ViewState.QUIZ);
    } catch (e) {
      console.error(e);
      alert("Could not load quest. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuizComplete = (earnedXp: number) => {
    const newTotalXp = xp + earnedXp;
    
    // Level up logic: Every 800 XP is a level
    const newLevel = Math.floor(newTotalXp / 800) + 1; // +1 assuming starting level 1 at 0 XP
    
    // Daily progress logic: Just accumulates
    setDailyProgress(prev => prev + earnedXp);

    // Award Study Pwr (10% of XP for example)
    const earnedPwr = Math.floor(earnedXp * 0.5);
    setStudyPwr(prev => prev + earnedPwr);

    if (newLevel > level) {
        // Handle Level Up animation/modal here if desired
    }
    
    setLevel(newLevel);
    setXp(newTotalXp);
    setActiveQuiz(null);
    setActiveTab(ViewState.HOME);
  };

  const handleRedeemVoucher = (cost: number) => {
    if (studyPwr >= cost) {
      setStudyPwr(prev => prev - cost);
    }
  };

  // View Router
  if (activeTab === ViewState.LANDING) {
      return <LandingPage onStart={() => setActiveTab(ViewState.HOME)} />;
  }

  if (activeTab === ViewState.QUIZ && activeQuiz) {
    return (
      <QuizView 
        data={activeQuiz} 
        onClose={() => setActiveTab(ViewState.HOME)} 
        onComplete={handleQuizComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans text-slate-800 max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-slate-100">
      
      {/* Main Content Area */}
      <main className="min-h-screen">
        {activeTab === ViewState.HOME && (
            <Dashboard 
                xp={xp}
                level={level}
                streak={streak}
                isLoading={isLoading}
                quests={quests}
                onStartQuest={handleStartQuest}
                dailyProgress={dailyProgress}
                dailyGoal={dailyGoal}
            />
        )}
        
        {activeTab === ViewState.QUESTS && (
            <QuestLibrary 
                onStartQuest={handleStartQuest}
                quests={quests}
            />
        )}

        {activeTab === ViewState.FOCUS && (
            <FocusView />
        )}

        {activeTab === ViewState.SHOP && (
            <ShopView studyPwr={studyPwr} onRedeem={handleRedeemVoucher} />
        )}

        {activeTab === ViewState.PROFILE && (
            <ProfileView 
                xp={xp} 
                level={level} 
                streak={streak}
                studyPwr={studyPwr}
            />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-4 py-3 flex justify-between items-center z-40 max-w-md mx-auto rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
        <NavButton 
          active={activeTab === ViewState.HOME} 
          onClick={() => setActiveTab(ViewState.HOME)} 
          icon={<Home />} 
          label="Home" 
        />
        <NavButton 
          active={activeTab === ViewState.QUESTS} 
          onClick={() => setActiveTab(ViewState.QUESTS)} 
          icon={<Compass />} 
          label="Explore" 
        />
        <NavButton 
          active={activeTab === ViewState.SHOP} 
          onClick={() => setActiveTab(ViewState.SHOP)} 
          icon={<ShoppingBag />} 
          label="Shop" 
        />
        <NavButton 
          active={activeTab === ViewState.FOCUS} 
          onClick={() => setActiveTab(ViewState.FOCUS)} 
          icon={<BrainCircuit />} 
          label="Focus" 
        />
        <NavButton 
          active={activeTab === ViewState.PROFILE} 
          onClick={() => setActiveTab(ViewState.PROFILE)} 
          icon={<User />} 
          label="Profile" 
        />
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 w-16 ${
        active 
        ? 'text-orange-600 bg-orange-50' 
        : 'text-slate-400 hover:text-slate-600'
    }`}
  >
    <div className={`w-6 h-6 ${active ? 'fill-current' : ''}`}>
        {React.cloneElement(icon as React.ReactElement, { strokeWidth: active ? 2.5 : 2 })}
    </div>
    <span className={`text-[10px] font-bold tracking-wide ${active ? 'block' : 'hidden'}`}>{label}</span>
  </button>
);

export default App;
