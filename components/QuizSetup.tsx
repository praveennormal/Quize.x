
import React, { useState } from 'react';
import { Difficulty, QuizSettings } from '../types';
import { LANGUAGES, PRESET_TOPICS } from '../constants';

interface QuizSetupProps {
  onStart: (settings: QuizSettings) => void;
  onViewProfile: () => void;
}

const DIFFICULTY_METADATA = {
  [Difficulty.EASY]: { label: 'Easy', color: 'text-emerald-600', active: 'bg-emerald-500 text-white border-emerald-500' },
  [Difficulty.MEDIUM]: { label: 'Medium', color: 'text-amber-600', active: 'bg-amber-500 text-white border-amber-500' },
  [Difficulty.HARD]: { label: 'Hard', color: 'text-rose-600', active: 'bg-rose-500 text-white border-rose-500' },
};

export const QuizSetup: React.FC<QuizSetupProps> = ({ onStart, onViewProfile }) => {
  const [topic, setTopic] = useState(PRESET_TOPICS[0]);
  const [customTopic, setCustomTopic] = useState('');
  const [language, setLanguage] = useState('en');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [numQuestions, setNumQuestions] = useState(5);
  const [timeLimit, setTimeLimit] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({
      topic: customTopic.trim() !== '' ? customTopic : topic,
      language,
      difficulty,
      numQuestions,
      timeLimit
    });
  };

  return (
    <div className="p-8 md:p-12">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Configure Quiz</h2>
          <p className="text-slate-500 text-sm">Personalize your learning session with custom topics and difficulty.</p>
        </div>
        <button 
          onClick={onViewProfile}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all active:scale-95 text-sm shadow-lg shadow-indigo-200 dark:shadow-none"
        >
          <span>👤</span> Profile
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">Select or Enter Topic</label>
          <div className="flex flex-wrap gap-2 mb-4">
            {PRESET_TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {setTopic(t); setCustomTopic('');}}
                className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${
                  topic === t && !customTopic 
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Type a custom topic..."
            className="w-full bg-slate-50 dark:bg-slate-800/50 px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-800 dark:text-slate-100 font-medium"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/50 px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-slate-100 font-medium appearance-none"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="dark:bg-slate-900">
                    {l.flag} {l.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">Difficulty Level</label>
              <div className="grid grid-cols-3 gap-3">
                {Object.values(Difficulty).map((d) => {
                  const meta = DIFFICULTY_METADATA[d];
                  const isActive = difficulty === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDifficulty(d)}
                      className={`py-3 text-sm font-bold transition-all rounded-xl border ${
                        isActive ? meta.active : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                      }`}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 flex justify-between">
                <span>Number of Questions</span>
                <span className="text-indigo-600 font-bold">{numQuestions}</span>
              </label>
              <input
                type="range"
                min="3"
                max="15"
                step="1"
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">Time per Question</label>
              <div className="grid grid-cols-4 gap-3">
                {[15, 30, 45, 60].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setTimeLimit(time)}
                    className={`py-2 text-sm font-bold rounded-xl border transition-all ${
                      timeLimit === time ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-indigo-500' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    {time}s
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transform transition-all active:scale-[0.98] shadow-xl shadow-indigo-100 dark:shadow-none mt-4"
        >
          Start Quiz
        </button>
      </form>
    </div>
  );
};
