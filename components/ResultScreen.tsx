
import React, { useState } from 'react';
import { QuizSettings, Question } from '../types';

interface ResultScreenProps {
  score: number;
  settings: QuizSettings;
  questions: Question[];
  userAnswers: (string | null)[];
  onRestart: () => void;
  onGoHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ score, settings, questions, userAnswers, onRestart, onGoHome }) => {
  const [filterMode, setFilterMode] = useState<'mistakes' | 'all'>(userAnswers.length > score ? 'mistakes' : 'all');
  
  const totalQuestions = settings.numQuestions;
  const percentage = (score / totalQuestions) * 100;
  const incorrectCount = userAnswers.filter((ans, i) => ans !== null && ans !== questions[i].correctAnswer).length;
  const timedOutCount = userAnswers.filter(ans => ans === null).length;

  const displayIndices = questions
    .map((_, i) => i)
    .filter(i => filterMode === 'all' || userAnswers[i] !== questions[i].correctAnswer);

  const handleShare = async () => {
    const text = `I scored ${score}/${totalQuestions} in ${settings.topic} on Quize.x! My accuracy: ${Math.round(percentage)}%.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'My Quize.x Score', text, url: window.location.href });
      } catch (err) {}
    } else {
      navigator.clipboard.writeText(text);
      alert('Score copied to clipboard!');
    }
  };

  let title = "Well Done!";
  let subtitle = "You've successfully completed the quiz.";
  let emoji = "🎉";
  let colorClass = "text-indigo-600";

  if (percentage === 100) { 
    title = "Perfect Score!"; emoji = "🏆"; subtitle = "You mastered every single question.";
  } else if (percentage >= 80) { 
    title = "Outstanding!"; emoji = "🌟"; subtitle = "Great understanding of the topic.";
  } else if (percentage >= 50) { 
    title = "Good Job!"; emoji = "✅"; subtitle = "You have a solid foundation."; colorClass = "text-emerald-600";
  } else {
    title = "Keep Practicing"; emoji = "📚"; subtitle = "Learning takes time. Try again!"; colorClass = "text-rose-600";
  }

  return (
    <div className="p-8 md:p-12">
      <div className="text-center mb-12">
        <div className="mb-6 text-7xl">{emoji}</div>
        <h2 className="text-4xl font-extrabold mb-3 tracking-tight">{title}</h2>
        <p className="text-slate-500 font-medium mb-10">{subtitle}</p>
        
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-10 mb-10 inline-block min-w-full md:min-w-[450px] border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className={`text-8xl font-black mb-6 ${colorClass}`}>
            {score}<span className="text-slate-300 dark:text-slate-700 text-4xl mx-2">/</span>{totalQuestions}
          </div>
          
          <div className="flex flex-col gap-3 mb-10">
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600" style={{width: `${percentage}%`}}></div>
            </div>
            <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Success Rate: {Math.round(percentage)}%</div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-10">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="text-emerald-600 font-bold text-2xl">{score}</div>
              <div className="text-xs text-slate-400 font-bold uppercase">Correct</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="text-rose-600 font-bold text-2xl">{incorrectCount}</div>
              <div className="text-xs text-slate-400 font-bold uppercase">Wrong</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="text-amber-600 font-bold text-2xl">{timedOutCount}</div>
              <div className="text-xs text-slate-400 font-bold uppercase">Missed</div>
            </div>
          </div>

          <button onClick={handleShare} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-indigo-100 dark:shadow-none">
            <span>📤</span> Share Results
          </button>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-sm mx-auto">
          <button onClick={onRestart} className="flex-1 px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Try Again</button>
          <button onClick={onGoHome} className="flex-1 px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-bold hover:bg-slate-50 transition-all">Go Home</button>
        </div>
      </div>

      <div className="mt-20 border-t border-slate-100 dark:border-slate-800 pt-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <h3 className="text-2xl font-bold tracking-tight">Review Questions</h3>
          <div className="flex bg-slate-50 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-700">
            <button onClick={() => setFilterMode('mistakes')} className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${filterMode === 'mistakes' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-400 hover:text-slate-600'}`}>Mistakes</button>
            <button onClick={() => setFilterMode('all')} className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${filterMode === 'all' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-slate-400 hover:text-slate-600'}`}>All Questions</button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {displayIndices.map((idx) => {
            const q = questions[idx];
            const userAns = userAnswers[idx];
            const isCorrect = userAns === q.correctAnswer;
            const isTimedOut = userAns === null;
            let statusLabel = isCorrect ? 'Correct' : isTimedOut ? 'Timed Out' : 'Incorrect';
            let colorStyle = isCorrect ? 'border-emerald-100 dark:border-emerald-900/30' : 'border-rose-100 dark:border-rose-900/30';
            let badgeStyle = isCorrect ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600';

            return (
              <div key={q.id} className={`bg-white dark:bg-slate-800/50 rounded-3xl border ${colorStyle} overflow-hidden shadow-sm`}>
                <div className="p-6 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50 border-b border-inherit">
                  <h4 className="text-xl font-bold leading-tight flex-grow pr-4">{q.text}</h4>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${badgeStyle}`}>{statusLabel}</span>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {q.options.map((opt, i) => (
                      <div key={i} className={`p-4 rounded-xl border text-sm flex items-center gap-3 transition-colors ${opt === q.correctAnswer ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-bold' : opt === userAns ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400 font-bold' : 'border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400'}`}>
                        <span className="w-6 h-6 flex items-center justify-center bg-slate-100 dark:bg-slate-700 text-[10px] font-bold rounded-lg shrink-0">{String.fromCharCode(65 + i)}</span> {opt}
                      </div>
                    ))}
                  </div>
                  <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border-l-4 border-indigo-500 text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                    <span className="font-bold text-indigo-600 block mb-1 not-italic text-xs uppercase tracking-widest">Insight</span>
                    {q.explanation}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
