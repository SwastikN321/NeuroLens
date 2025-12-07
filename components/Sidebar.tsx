import React from 'react';
import { Brain, Activity, Zap, Clock, ShieldCheck, Info } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="hidden lg:flex flex-col w-80 bg-slate-900 border-r border-slate-800 h-full p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-2 text-neuro-400">
        <Brain className="w-8 h-8" />
        <h1 className="text-2xl font-bold tracking-tight text-white">NeuroLens</h1>
      </div>
      <p className="text-xs text-neuro-300 font-medium mb-10 tracking-wide uppercase opacity-80">AI Cognitive State Coach</p>

      <div className="space-y-8">
        <section>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">How it Works</h2>
          <ol className="space-y-4 text-sm text-slate-300">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-800 text-neuro-400 flex items-center justify-center font-bold text-xs">1</span>
              <span>Upload a selfie image or short video.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-800 text-neuro-400 flex items-center justify-center font-bold text-xs">2</span>
              <span>Describe what you're doing and how you feel.</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-800 text-neuro-400 flex items-center justify-center font-bold text-xs">3</span>
              <span>Get a cognitive scorecard and a 3-hour action plan.</span>
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Privacy & Safety</h2>
          <div className="flex items-start gap-3 mb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-slate-400">Media is processed ephemerally by Gemini 3 Pro and is not stored.</p>
          </div>
          <div className="flex items-start gap-3">
             <Info className="w-5 h-5 text-slate-500 mt-0.5 flex-shrink-0" />
             <p className="text-xs text-slate-500">NeuroLens is an experimental tool. It is not a medical device and does not provide medical advice.</p>
          </div>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Metrics Analyzed</h2>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-slate-300">
              <div className="bg-slate-800 p-1.5 rounded-md">
                <Activity className="w-4 h-4 text-blue-400" />
              </div>
              <span>Focus & Attention</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300">
              <div className="bg-slate-800 p-1.5 rounded-md">
                <Zap className="w-4 h-4 text-purple-400" />
              </div>
              <span>Cognitive Load</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-300">
              <div className="bg-slate-800 p-1.5 rounded-md">
                <Clock className="w-4 h-4 text-yellow-400" />
              </div>
              <span>Optimal Work/Rest</span>
            </li>
          </ul>
        </section>
      </div>
      
      <div className="mt-auto pt-6 border-t border-slate-800">
        <p className="text-xs text-slate-500">
          Powered by Google Gemini 3 Pro
          <br />
          v2.0.0
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
