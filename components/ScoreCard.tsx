import React from 'react';
import { NeuroLensScores } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

interface ScoreCardProps {
  scores: NeuroLensScores;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ scores }) => {
  const data = [
    { name: 'Focus', value: scores.focus, color: '#38bdf8' },         // Sky 400
    { name: 'Stability', value: scores.emotional_stability, color: '#4ade80' }, // Green 400
    { name: 'Stress', value: scores.stress, color: '#f87171' },       // Red 400
    { name: 'Fatigue', value: scores.fatigue, color: '#fb923c' },     // Orange 400
    { name: 'Load', value: scores.cognitive_load, color: '#c084fc' }, // Purple 400
  ];

  // Helper to get color based on value for specific metrics
  // "positive" means high score is GOOD (Focus, Stability)
  // "negative" means high score is BAD (Stress, Fatigue, Load)
  const getScoreColor = (value: number, type: 'positive' | 'negative') => {
    if (type === 'positive') {
      if (value >= 75) return 'text-emerald-400';
      if (value >= 40) return 'text-yellow-400';
      return 'text-red-400';
    } else {
      if (value >= 75) return 'text-red-400';
      if (value >= 40) return 'text-yellow-400';
      return 'text-emerald-400';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
      <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <span className="w-1.5 h-6 bg-neuro-500 rounded-full"></span>
        Cognitive State Scorecard
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1 tracking-wider">Focus</div>
          <div className={`text-2xl font-bold ${getScoreColor(scores.focus, 'positive')}`}>{scores.focus}</div>
        </div>
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1 tracking-wider">Stability</div>
          <div className={`text-2xl font-bold ${getScoreColor(scores.emotional_stability, 'positive')}`}>{scores.emotional_stability}</div>
        </div>
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1 tracking-wider">Stress</div>
          <div className={`text-2xl font-bold ${getScoreColor(scores.stress, 'negative')}`}>{scores.stress}</div>
        </div>
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1 tracking-wider">Fatigue</div>
          <div className={`text-2xl font-bold ${getScoreColor(scores.fatigue, 'negative')}`}>{scores.fatigue}</div>
        </div>
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 col-span-2 md:col-span-1">
          <div className="text-slate-400 text-[10px] uppercase font-bold mb-1 tracking-wider">Cog. Load</div>
          <div className={`text-2xl font-bold ${getScoreColor(scores.cognitive_load, 'negative')}`}>{scores.cognitive_load}</div>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis 
              type="category" 
              dataKey="name" 
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }} 
              width={60}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{fill: '#1e293b', opacity: 0.4}}
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} background={{ fill: '#1e293b', radius: [0, 4, 4, 0] }}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ScoreCard;
