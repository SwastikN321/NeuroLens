import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import UploadForm from './components/UploadForm';
import ScoreCard from './components/ScoreCard';
import AnalysisResult from './components/AnalysisResult';
import { NeuroLensAnalysis } from './types';
import { analyzeNeuroLens } from './services/geminiService';
import { ArrowLeft, Brain } from 'lucide-react';

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<NeuroLensAnalysis | null>(null);
  const [summary, setSummary] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseNeuroLensResponse = (raw: string): { analysis: NeuroLensAnalysis | null; summary: string } => {
    try {
      // Find JSON block
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        // Fallback if no JSON found, treat whole text as summary (though scorecard will fail)
        return { analysis: null, summary: raw };
      }
      
      const jsonStr = jsonMatch[0];
      const parsedAnalysis = JSON.parse(jsonStr) as NeuroLensAnalysis;
      
      // Extract everything after (or around) the JSON block
      let summaryText = raw.replace(jsonStr, '');
      
      // Clean up Markdown artifacts (```json, ```, etc.)
      summaryText = summaryText.replace(/```[a-z]*\s*/gi, '');
      
      return { analysis: parsedAnalysis, summary: summaryText.trim() };
    } catch (e) {
      console.error("Parsing error", e);
      return { analysis: null, summary: raw };
    }
  };

  const handleAnalyze = async (file: File | null, context: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const rawText = await analyzeNeuroLens(file, context);
      const { analysis: parsedAnalysis, summary: parsedSummary } = parseNeuroLensResponse(rawText);
      
      if (!parsedAnalysis) {
        throw new Error("Could not parse AI response. Please try again.");
      }

      setAnalysis(parsedAnalysis);
      setSummary(parsedSummary);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze media. Please try again or check your API key/Internet connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setAnalysis(null);
    setSummary('');
    setError(null);
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 h-full overflow-y-auto relative">
        <div className="max-w-5xl mx-auto px-6 py-10 md:py-16">
          
          {/* Header Mobile Only */}
          <div className="flex lg:hidden items-center gap-3 mb-8">
             <Brain className="w-8 h-8 text-neuro-500" />
             <h1 className="text-2xl font-bold text-white">NeuroLens</h1>
          </div>

          {!analysis ? (
            <div className="animate-fade-in-up">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                  Understand your cognitive state.
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                  Upload a quick selfie video or photo. Our AI analyzes your micro-expressions and context to provide a personalized cognitive load report and study plan.
                </p>
              </div>
              
              <UploadForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
              
              {error && (
                <div className="mt-6 text-center text-red-400 bg-red-950/30 p-4 rounded-lg border border-red-900/50 max-w-3xl mx-auto">
                  {error}
                </div>
              )}
            </div>
          ) : (
            <div className="animate-fade-in space-y-8 pb-20">
              <button 
                onClick={resetAnalysis}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4 group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Upload
              </button>
              
              <ScoreCard scores={analysis.scores} />
              <AnalysisResult analysis={analysis} summary={summary} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;