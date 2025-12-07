import React from 'react';
import { NeuroLensAnalysis } from '../types';
import { Lightbulb, Calendar, CheckCircle, Coffee, Briefcase, Zap, AlertCircle } from 'lucide-react';
import Markdown from 'react-markdown';

interface Props {
  analysis: NeuroLensAnalysis;
  summary: string;
}

const AnalysisResult: React.FC<Props> = ({ analysis, summary }) => {
  return (
    <div className="space-y-6">
      
      {/* State & Risk Labels */}
      <div className="flex flex-wrap gap-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-neuro-900/40 border border-neuro-500/30 rounded-full text-neuro-300 text-sm font-medium">
          <Zap className="w-4 h-4" />
          State: <span className="text-white capitalize">{analysis.labels.overall_state.replace('_', ' ')}</span>
        </div>
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${
          analysis.labels.risk_level === 'high' ? 'bg-red-900/40 border-red-500/30 text-red-300' :
          analysis.labels.risk_level === 'moderate' ? 'bg-yellow-900/40 border-yellow-500/30 text-yellow-300' :
          'bg-emerald-900/40 border-emerald-500/30 text-emerald-300'
        }`}>
          <AlertCircle className="w-4 h-4" />
          Risk Level: <span className="capitalize">{analysis.labels.risk_level}</span>
        </div>
      </div>

      {/* Summary Text */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-white mb-3">NeuroLens Summary</h3>
        <div className="prose prose-invert prose-slate max-w-none text-slate-300 leading-relaxed">
          <Markdown>{summary}</Markdown>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
         <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-white">Insights</h3>
          </div>
          <ul className="space-y-3">
            {analysis.insights.map((insight, idx) => (
              <li key={idx} className="flex gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-neuro-500 mt-2 flex-shrink-0"></div>
                <span className="text-sm">{insight}</span>
              </li>
            ))}
          </ul>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Actions Next Hour */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-semibold text-white">Next Hour Actions</h3>
          </div>
          <ul className="space-y-4 flex-1">
            {analysis.actions_next_hour.map((action, idx) => (
              <li key={idx} className="flex gap-3 text-slate-300 group">
                 <div className="flex-shrink-0 mt-0.5">
                   <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center group-hover:border-emerald-500 transition-colors">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-700 group-hover:bg-emerald-500 transition-colors"></div>
                   </div>
                 </div>
                <span className="text-sm leading-snug">{action}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Study Plan */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-purple-500" />
            <h3 className="text-lg font-semibold text-white">3-Hour Plan</h3>
          </div>
          <div className="relative border-l border-slate-700 ml-3 space-y-6">
            {analysis.study_plan_next_3_hours.blocks.map((item, idx) => {
              const isRest = item.activity_type.includes('rest');
              const isPhysical = item.activity_type.includes('physical');
              
              const Icon = isRest ? Coffee : (isPhysical ? Zap : Briefcase);
              const colorClass = isRest ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                                 isPhysical ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                 'bg-purple-500/10 text-purple-400 border-purple-500/20';
              const dotColor = isRest ? 'border-emerald-500 text-emerald-500' : 
                               isPhysical ? 'border-blue-500 text-blue-500' :
                               'border-purple-500 text-purple-500';

              return (
                <div key={idx} className="relative pl-8">
                  <div className={`absolute -left-3 top-0 w-6 h-6 rounded-full border-2 bg-slate-900 flex items-center justify-center ${dotColor}`}>
                    <div className="w-2 h-2 rounded-full bg-current"></div>
                  </div>
                  <div className={`p-3 rounded-lg border ${colorClass}`}>
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                         <span className="text-xs font-bold uppercase tracking-wider opacity-80">{item.label}</span>
                         <span className="text-xs opacity-60">• {item.duration_minutes}m</span>
                      </div>
                      <Icon className="w-4 h-4 opacity-80" />
                    </div>
                    <div className="text-sm font-medium mb-1">
                      {item.description}
                    </div>
                    <div className="text-xs opacity-75 capitalize">{item.activity_type.replace('_', ' ')}</div>
                  </div>
                </div>
              );
            })}
          </div>
          {analysis.study_plan_next_3_hours.notes && (
            <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 italic">
              Note: {analysis.study_plan_next_3_hours.notes}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AnalysisResult;