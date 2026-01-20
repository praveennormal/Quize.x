
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { QuizSetup } from './components/QuizSetup';
import { QuizGame } from './components/QuizGame';
import { ResultScreen } from './components/ResultScreen';
import { Profile } from './components/Profile';
import { generateQuiz } from './services/geminiService';
import { getFallbackQuiz } from './services/offlineData';
import { localQuizStore } from './services/database';
import { AppState, QuizSettings, Question, QuizResult, UserProfile } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.SETUP);
  const [settings, setSettings] = useState<QuizSettings | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [lastScore, setLastScore] = useState(0);
  const [resultsHistory, setResultsHistory] = useState<QuizResult[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({ username: 'Learner', avatarEmoji: '🎓' });
  const [loadingMessage, setLoadingMessage] = useState("Preparing your session...");
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [offlineSource, setOfflineSource] = useState<'cached' | 'static' | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Load history, profile and theme on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('lingoquiz_history');
    if (savedHistory) {
      try {
        setResultsHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to load history");
      }
    }

    const savedProfile = localStorage.getItem('lingoquiz_profile');
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error("Failed to load profile");
      }
    }

    const savedTheme = localStorage.getItem('lingoquiz_theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.className = savedTheme;
      document.body.className = savedTheme;
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('lingoquiz_theme', newTheme);
    document.documentElement.className = newTheme;
    document.body.className = newTheme;
  };

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    localStorage.setItem('lingoquiz_profile', JSON.stringify(newProfile));
  };

  const handleStartQuiz = async (newSettings: QuizSettings) => {
    setSettings(newSettings);
    setState(AppState.LOADING);
    setUserAnswers([]);
    setIsOfflineMode(false);
    setOfflineSource(null);
    setLoadingMessage("Generating questions using AI...");

    try {
      const generatedQuestions = await generateQuiz(newSettings);
      setQuestions(generatedQuestions);
      await localQuizStore.saveQuiz(
        newSettings.language, 
        newSettings.topic, 
        newSettings.difficulty, 
        generatedQuestions
      );
      setState(AppState.QUIZ);
    } catch (error: any) {
      console.warn("API Error, attempting local database lookup:", error.message);
      setLoadingMessage("Looking for local quiz content...");

      const cachedQuestions = await localQuizStore.getQuiz(
        newSettings.language,
        newSettings.topic,
        newSettings.difficulty
      );

      if (cachedQuestions) {
        setQuestions(cachedQuestions);
        setIsOfflineMode(true);
        setOfflineSource('cached');
        setState(AppState.QUIZ);
      } else {
        const fallback = getFallbackQuiz(newSettings.language, newSettings.topic);
        if (fallback) {
          setQuestions(fallback);
          setIsOfflineMode(true);
          setOfflineSource('static');
          setState(AppState.QUIZ);
        } else {
          alert("Couldn't connect to AI and no local content found for this topic. Please try a common topic like 'Science' or 'Maths'.");
          setState(AppState.SETUP);
        }
      }
    }
  };

  const handleFinishQuiz = (score: number, answers: (string | null)[]) => {
    setLastScore(score);
    setUserAnswers(answers);
    
    if (settings) {
      const newResult: QuizResult = {
        date: new Date().toISOString(),
        topic: settings.topic,
        score,
        total: questions.length,
        difficulty: settings.difficulty,
        language: settings.language
      };
      const updatedHistory = [...resultsHistory, newResult];
      setResultsHistory(updatedHistory);
      localStorage.setItem('lingoquiz_history', JSON.stringify(updatedHistory));
    }
    setState(AppState.RESULTS);
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to delete all your history?")) {
      setResultsHistory([]);
      localStorage.removeItem('lingoquiz_history');
    }
  };

  const handleRestart = () => {
    if (settings) {
      handleStartQuiz(settings);
    }
  };

  const renderContent = () => {
    switch (state) {
      case AppState.SETUP:
        return <QuizSetup onStart={handleStartQuiz} onViewProfile={() => setState(AppState.PROFILE)} />;
      
      case AppState.LOADING:
        return (
          <div className="p-20 text-center">
            <div className={`w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-8 ${theme === 'dark' ? 'border-indigo-500' : 'border-indigo-600'}`}></div>
            <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{loadingMessage}</h3>
            <p className={`${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'} mt-3 font-medium`}>Checking offline capabilities...</p>
          </div>
        );

      case AppState.QUIZ:
        return (
          <div className="relative">
            {isOfflineMode && (
              <div className="absolute top-4 right-8 z-10 flex flex-col items-end gap-1">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border shadow-sm ${theme === 'dark' ? 'bg-amber-900/30 text-amber-500 border-amber-800' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>
                  Offline Mode
                </span>
              </div>
            )}
            <QuizGame 
              questions={questions} 
              timeLimit={settings?.timeLimit || 30} 
              onFinish={handleFinishQuiz} 
            />
          </div>
        );

      case AppState.RESULTS:
        return settings ? (
          <ResultScreen 
            score={lastScore} 
            settings={{...settings, numQuestions: questions.length}}
            questions={questions}
            userAnswers={userAnswers}
            onRestart={handleRestart} 
            onGoHome={() => setState(AppState.SETUP)} 
          />
        ) : null;

      case AppState.PROFILE:
        return (
          <Profile 
            results={resultsHistory} 
            profile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            onBack={() => setState(AppState.SETUP)} 
            onClearHistory={handleClearHistory}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Layout theme={theme} onToggleTheme={toggleTheme}>
      {renderContent()}
    </Layout>
  );
};

export default App;
