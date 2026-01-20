import React, { useState } from 'react';
import { QuizData } from '../types';
import { ArrowLeft, CheckCircle2, XCircle, Trophy } from 'lucide-react';

interface QuizViewProps {
  data: QuizData;
  onClose: () => void;
  onComplete: (xp: number) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ data, onClose, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = data.questions[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);
    
    if (index === currentQuestion.correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < data.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleFinish = () => {
    onComplete(score * 50);
  };

  if (isCompleted) {
    return (
      <div className="fixed inset-0 z-50 bg-[#FFFBF5] flex flex-col items-center justify-center p-6 animate-in zoom-in-95 duration-300">
        <div className="relative">
           <div className="absolute inset-0 bg-yellow-400 blur-[60px] opacity-20 rounded-full"></div>
           <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-6 shadow-2xl relative z-10 animate-bounce">
             <Trophy className="w-16 h-16 text-yellow-500 fill-yellow-500" />
           </div>
        </div>
        
        <h2 className="text-3xl font-black text-[#5D4037] mb-2 text-center">Quest Complete!</h2>
        <p className="text-[#8D6E63] mb-10 text-center text-lg">You scored {score}/{data.questions.length} and earned <span className="font-bold text-orange-500">{score * 50} XP</span>.</p>
        
        <button 
          onClick={handleFinish}
          className="w-full max-w-sm bg-[#1A1A1A] text-white font-bold py-5 rounded-2xl shadow-xl hover:scale-105 transition-all duration-300"
        >
          Claim Rewards
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#FFFBF5] flex flex-col h-full font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <button onClick={onClose} className="p-2 -ml-2 rounded-full hover:bg-slate-100 text-slate-500">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="h-3 flex-1 mx-6 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-orange-400 to-rose-500 transition-all duration-500 ease-out rounded-full"
            style={{ width: `${((currentQuestionIndex + 1) / data.questions.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-bold text-slate-400 font-mono">
          {currentQuestionIndex + 1}/{data.questions.length}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 pb-32">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50 mb-6">
          <h2 className="text-xl font-bold text-[#5D4037] leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let stateStyle = "bg-white border-transparent shadow-sm hover:shadow-md hover:border-orange-200 text-slate-700";
            
            if (showResult) {
               if (idx === currentQuestion.correctAnswerIndex) {
                 stateStyle = "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-none ring-1 ring-emerald-500";
               } else if (idx === selectedOption) {
                 stateStyle = "bg-rose-50 border-rose-500 text-rose-800 shadow-none ring-1 ring-rose-500";
               } else {
                 stateStyle = "bg-slate-50 text-slate-400 opacity-60";
               }
            } else if (selectedOption === idx) {
               stateStyle = "bg-indigo-50 border-indigo-500 text-indigo-700";
            }

            return (
              <button
                key={idx}
                disabled={showResult}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full p-5 rounded-2xl border-2 text-left transition-all duration-200 flex items-center justify-between group ${stateStyle}`}
              >
                <span className="font-semibold text-lg">{option}</span>
                {showResult && idx === currentQuestion.correctAnswerIndex && (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 fill-emerald-100" />
                )}
                {showResult && idx === selectedOption && idx !== currentQuestion.correctAnswerIndex && (
                  <XCircle className="w-6 h-6 text-rose-500 fill-rose-100" />
                )}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-6 p-5 bg-indigo-50 rounded-2xl border border-indigo-100 animate-in slide-in-from-bottom-4">
            <p className="text-indigo-900 leading-relaxed">
              <span className="font-bold block mb-1 uppercase text-xs tracking-wider text-indigo-400">Explanation</span> 
              {currentQuestion.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white p-6 border-t border-slate-100 fixed bottom-0 left-0 right-0 z-20 pb-safe">
        <button
          disabled={!showResult}
          onClick={handleNext}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl ${
            showResult 
              ? 'bg-[#1A1A1A] text-white hover:scale-[1.02]' 
              : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
          }`}
        >
          {currentQuestionIndex === data.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default QuizView;