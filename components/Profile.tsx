
import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { QuizResult, UserProfile } from '../types';
import { LANGUAGES } from '../constants';
import { localQuizStore } from '../services/database';

interface ProfileProps {
  results: QuizResult[];
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  onBack: () => void;
  onClearHistory: () => void;
}

const AVATARS = ['😊', '😎', '🎓', '🚀', '🧠', '🌟', '⚡', '💡', '🎨', '🏆'];

const getRelativeTime = (dateString: string) => {
  const now = new Date();
  const date = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return date.toLocaleDateString();
};

export const Profile: React.FC<ProfileProps> = ({ results, profile, onUpdateProfile, onBack, onClearHistory }) => {
  const [dbStats, setDbStats] = useState<{ count: number; topics: string[] }>({ count: 0, topics: [] });
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile.username);
  const [editAvatar, setEditAvatar] = useState(profile.avatarEmoji);

  useEffect(() => {
    localQuizStore.getCacheStats().then(setDbStats);
  }, []);

  const handleSaveProfile = () => {
    onUpdateProfile({ username: editName.trim() || 'Explorer', avatarEmoji: editAvatar });
    setIsEditing(false);
  };

  const chartData = results.slice(-10).map((r, i) => ({
    name: `Quiz ${i + 1}`,
    score: Math.round((r.score / r.total) * 100),
  }));

  const topicScores = results.reduce((acc, curr) => {
    if (!acc[curr.topic]) acc[curr.topic] = { total: 0, count: 0 };
    acc[curr.topic].total += (curr.score / curr.total) * 100;
    acc[curr.topic].count += 1;
    return acc;
  }, {} as Record<string, { total: number; count: number }>);

  const topicData = Object.entries(topicScores).map(([topic, stats]: [string, { total: number; count: number }]) => ({
    topic,
    avg: Math.round(stats.total / stats.count)
  }));

  const accuracy = results.length > 0 ? Math.round((results.reduce((s, r) => s + r.score, 0) / results.reduce((s, r) => s + r.total, 0)) * 100) : 0;

  const getRank = () => {
    const total = results.length;
    if (total === 0) return "New Learner";
    if (total < 5) return "Rising Star";
    if (total < 15) return "Knowledge Seeker";
    if (total < 30) return "Expert Scholar";
    return "Grandmaster Architect";
  };

  return (
    <div className="p-8 md:p-12 max-h-[85vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-10 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-20 py-4 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
          <span className="p-2 bg-indigo-600 text-white rounded-xl">👤</span> User Profile
        </h2>
        <button onClick={onBack} className="text-sm text-slate-400 hover:text-indigo-600 font-bold transition-colors">Close</button>
      </div>

      <div className="space-y-12">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-10 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="w-28 h-28 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center text-6xl shadow-inner border border-white/30">
              {profile.avatarEmoji}
            </div>
            <div className="text-center md:text-left flex-grow">
              <h3 className="text-4xl font-extrabold tracking-tight mb-2">{profile.username}</h3>
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                <span className="text-yellow-300">★</span> {getRank()}
              </div>
            </div>
            <div className="md:ml-auto grid grid-cols-2 gap-4">
              <div className="text-center bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/10 min-w-[120px]">
                <div className="text-3xl font-black">{results.length}</div>
                <div className="text-[10px] uppercase font-bold text-indigo-100 tracking-widest mt-1">Quizzes</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/10 min-w-[120px]">
                <div className="text-3xl font-black">{accuracy}%</div>
                <div className="text-[10px] uppercase font-bold text-indigo-100 tracking-widest mt-1">Accuracy</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Performance Trends</h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" hide />
                  <YAxis domain={[0, 100]} hide />
                  <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                  <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={4} dot={{r: 6, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff'}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Topic Mastery</h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicData} layout="vertical">
                  <YAxis dataKey="topic" type="category" width={80} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} axisLine={false} tickLine={false} />
                  <XAxis type="number" hide />
                  <Bar dataKey="avg" radius={[0, 8, 8, 0]} fill="#4f46e5" fillOpacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold tracking-tight mb-8">Recent History</h3>
          <div className="space-y-4">
            {results.length === 0 ? (
              <div className="py-12 text-center bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
                <p className="text-slate-400 font-medium">No quiz data recorded yet.</p>
              </div>
            ) : (
              [...results].reverse().map((res, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center group hover:shadow-md transition-all">
                  <div className="flex items-center gap-5">
                    <span className="text-2xl">{LANGUAGES.find(l => l.code === res.language)?.flag || '🌐'}</span>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white">{res.topic}</h4>
                      <span className="text-xs text-slate-400 font-medium">{getRelativeTime(res.date)} • {res.difficulty}</span>
                    </div>
                  </div>
                  <div className="text-indigo-600 dark:text-indigo-400 font-bold text-2xl pr-2">{res.score}/{res.total}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
          <button 
            onClick={onClearHistory}
            className="text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors uppercase tracking-widest"
          >
            Clear Quiz History
          </button>
        </div>
      </div>
    </div>
  );
};
