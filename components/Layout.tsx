
import React from 'react';
import { Background } from './Background';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, title = "Quize.x", theme, onToggleTheme }) => {
  return (
    <div className={`min-h-screen flex flex-col items-center p-4 md:p-8 transition-colors duration-300 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
      <Background theme={theme} />
      <header className="w-full max-w-4xl mb-8 flex justify-between items-center z-10">
        <h1 className={`text-2xl font-extrabold tracking-tight flex items-center gap-2 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-indigo-600'}`}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">⚡</div> 
          {title}
        </h1>
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleTheme}
            className={`p-2.5 rounded-xl border transition-all active:scale-95 flex items-center justify-center ${
              theme === 'dark' 
                ? 'bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
            }`}
            title="Toggle Theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>
      <main className={`w-full max-w-4xl backdrop-blur-xl rounded-3xl shadow-2xl border overflow-hidden z-10 transition-all duration-300 ${
        theme === 'dark' 
          ? 'bg-slate-900/80 border-slate-800' 
          : 'bg-white/90 border-slate-100'
      }`}>
        {children}
      </main>
      <footer className={`mt-8 text-xs font-medium tracking-wide z-10 transition-colors duration-300 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
        &copy; {new Date().getFullYear()} Quize.x Learning • Powered by Gemini AI
      </footer>
    </div>
  );
};
