
import React, { useState, useEffect, useRef } from 'react';
import { Question } from '../types';

interface QuizGameProps {
  questions: Question[];
  timeLimit: number;
  onFinish: (score: number, userAnswers: (string | null)[]) => void;
}

const SOUNDS = {
  CLICK: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  CORRECT: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  INCORRECT: 'https://assets.mixkit.co/active_storage/sfx/2658/2658-preview.mp3',
  TIMEOUT: 'https://assets.mixkit.co/active_storage/sfx/1003/1003-preview.mp3'
};

export const QuizGame: React.FC<QuizGameProps> = ({ questions, timeLimit, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const timerRef = useRef<number | null>(null);

  const playSound = (url: string) => {
    const audio = new Audio(url);
    audio.volume = 0.3;
    audio.play().catch(() => {});
  };

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    setIsAnswered(false);
    setSelectedOption(null);
    setTimeLeft(timeLimit);

    if (timerRef.current) window.clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [currentIndex, timeLimit]);

  const handleTimeout = () => {
    if (!isAnswered) {
      playSound(SOUNDS.TIMEOUT);
      setIsAnswered(true);
      setSelectedOption(null);
      setUserAnswers(prev => {
        const newAnswers = [...prev];
        newAnswers[currentIndex] = null;
        return newAnswers;
      });
    }
  };

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;
    
    if (timerRef.current) window.clearInterval(timerRef.current);
    
    const isCorrect = option === currentQuestion.correctAnswer;
    playSound(isCorrect ? SOUNDS.CORRECT : SOUNDS.INCORRECT);
    
    setSelectedOption(option);
    setIsAnswered(true);
    setUserAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[currentIndex] = option;
      return newAnswers;
    });
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    playSound(SOUNDS.CLICK);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onFinish(score, userAnswers);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const timeProgress = (timeLeft / timeLimit) * 100;

  const getTimerColor = () => {
    if (timeLeft > timeLimit / 2) return 'text-indigo-600 dark:text-indigo-400';
    if (timeLeft > 5) return 'text-amber-500';
    return 'text-rose-600 animate-pulse';
  };

  if (!currentQuestion) {
    return (
      <div className="p-20 text-center">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-400 italic">Preparing next question...</p>
      </div>
    );
  }

  return (
    <div className="p-8 md:p-12">
      <div className="flex justify-between items-center mb-8">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question</span>
          <span className="text-xl font-extrabold">
            {currentIndex + 1} <span className="text-slate-400 font-normal">/ {questions.length}</span>
          </span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Time Left</span>
            <span className={`text-2xl font-bold ${getTimerColor()}`}>
              0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
            </span>
          </div>
          <div className="w-32 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ease-linear ${timeLeft < 5 ? 'bg-rose-500' : 'bg-indigo-500'}`} 
              style={{ width: `${timeProgress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full mb-12 overflow-hidden">
        <div 
          className="h-full bg-indigo-500 transition-all duration-500" 
          style={{ width: `${progress}%` }} 
        />
      </div>

      <div className="mb-10">
        <h3 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white leading-tight">
          {currentQuestion.text}
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-10">
        {currentQuestion.options.map((option, idx) => {
          const isCorrect = option === currentQuestion.correctAnswer;
          const isSelected = option === selectedOption;
          
          let style = "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-700/50";
          let textColor = "text-slate-700 dark:text-slate-200";
          
          if (isAnswered) {
            if (isCorrect) {
              style = "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20";
              textColor = "text-emerald-700 dark:text-emerald-400 font-bold";
            } else if (isSelected) {
              style = "border-rose-500 bg-rose-50 dark:bg-rose-900/20";
              textColor = "text-rose-700 dark:text-rose-400 font-bold";
            } else {
              style = "opacity-40 grayscale pointer-events-none";
            }
          }

          return (
            <button
              key={`${currentQuestion.id}-${idx}`}
              disabled={isAnswered}
              onClick={() => handleOptionSelect(option)}
              className={`w-full p-5 text-left rounded-2xl border transition-all flex items-center gap-5 group ${style}`}
            >
              <span className={`w-10 h-10 rounded-xl border flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                isAnswered && isCorrect ? 'bg-emerald-500 text-white border-emerald-500' : 
                isAnswered && isSelected ? 'bg-rose-500 text-white border-rose-500' : 
                'bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600'
              }`}>
                {String.fromCharCode(65 + idx)}
              </span>
              <span className={`text-lg flex-grow font-medium ${textColor}`}>{option}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 mb-8 p-8 bg-indigo-50 dark:bg-indigo-900/10 rounded-3xl border border-indigo-100 dark:border-indigo-800/50">
          <h4 className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
            <span>💡</span> Explanation
          </h4>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic">
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      <button
        onClick={handleNext}
        disabled={!isAnswered}
        className={`w-full py-5 rounded-2xl font-bold text-base transition-all transform active:scale-[0.98] ${
          isAnswered 
            ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200 dark:shadow-none' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
        }`}
      >
        {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
      </button>
    </div>
  );
};
