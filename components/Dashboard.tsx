
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { QuizResult } from '../types';

interface DashboardProps {
  results: QuizResult[];
  onBack: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ results, onBack }) => {
  const chartData = results.slice(-10).map((r, i) => ({
    name: `Quiz ${i + 1}`,
    score: (r.score / r.total) * 100,
    topic: r.topic
  }));

  // Fix: Explicitly type the accumulator using a Record assertion to ensure topicScores has valid indexing and internal types
  const topicScores = results.reduce((acc, curr) => {
    if (!acc[curr.topic]) {
      acc[curr.topic] = { total: 0, count: 0 };
    }
    acc[curr.topic].total += (curr.score / curr.total) * 100;
    acc[curr.topic].count += 1;
    return acc;
  }, {} as Record<string, { total: number; count: number }>);

  // Fix: Explicitly type the map callback parameters [string, { total: number; count: number }] to avoid 'unknown' type errors on stats
  const topicData = Object.entries(topicScores).map(([topic, stats]: [string, { total: number; count: number }]) => ({
    topic,
    avg: Math.round(stats.total / stats.count)
  }));

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Learning Analytics</h2>
        <button 
          onClick={onBack}
          className="px-4 py-2 text-slate-500 hover:text-indigo-600 font-semibold"
        >
          ← Back
        </button>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-400 italic">No quiz history yet. Complete a quiz to see your progress!</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6">Recent Performance Trends</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} dot={{ r: 6, fill: '#4f46e5' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6">Proficiency by Topic (%)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="topic" type="category" width={100} tick={{ fontSize: 12 }} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="avg" radius={[0, 8, 8, 0]}>
                    {topicData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`hsl(243, 75%, ${60 - index * 5}%)`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <div className="text-sm font-semibold text-indigo-400 mb-1">Total Quizzes</div>
              <div className="text-3xl font-bold text-indigo-600">{results.length}</div>
            </div>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
              <div className="text-sm font-semibold text-emerald-400 mb-1">Avg Score</div>
              <div className="text-3xl font-bold text-emerald-600">
                {Math.round(results.reduce((a, b) => a + (b.score/b.total), 0) / results.length * 100)}%
              </div>
            </div>
            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
              <div className="text-sm font-semibold text-orange-400 mb-1">Favorite Topic</div>
              <div className="text-xl font-bold text-orange-600 truncate">
                {topicData.sort((a,b) => b.avg - a.avg)[0]?.topic || "None"}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
