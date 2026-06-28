import React, { useState, useEffect } from 'react';
import { aiAdvisorsEngine, AIAdvisorReport } from '../../services/aiAdvisors';
import { aiServiceManager } from '../../services/ai';
import { CityStats, Grid } from '../../types';
import { Bot, TrendingUp, CheckCircle, Lightbulb, X } from 'lucide-react';

interface AIAdvisorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: CityStats;
  grid: Grid;
}

export const AIAdvisorsModal: React.FC<AIAdvisorsModalProps> = ({ isOpen, onClose, stats, grid }) => {
  const [reports, setReports] = useState<AIAdvisorReport[]>([]);

  useEffect(() => {
    if (isOpen) {
      aiAdvisorsEngine.generateSpecialistReports(stats, grid).then(setReports);
    }
  }, [isOpen, stats, grid]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-cyan-900 p-5 flex justify-between items-center border-b border-blue-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-500/20 rounded-xl border border-blue-400/30">
              <Bot className="w-6 h-6 text-cyan-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide">AI Specialist Advisory Suite</h2>
              <p className="text-xs text-cyan-200/80">Real-time intelligence forecasting for economy, infrastructure, and ecology</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-slate-200 text-xs">
          {!aiServiceManager.isAIConfigured() && (
            <div className="bg-amber-950/40 border border-amber-500/40 p-3 rounded-xl text-amber-200 flex items-center justify-between">
              <span>⚡ AI Cloud Key unconfigured — Operating in standalone procedural advisor mode.</span>
            </div>
          )}
          {reports.map(r => (
            <div key={r.advisorType} className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl space-y-3">
              <div className="flex justify-between items-center border-b border-slate-700/60 pb-2">
                <div>
                  <span className={`font-bold text-sm ${r.avatarColor}`}>{r.advisorName}</span>
                  <span className="text-slate-400 text-xs ml-2">({r.advisorType} Advisor)</span>
                </div>
                <div className="bg-slate-900 px-3 py-1 rounded-lg border border-slate-700 flex items-center gap-1.5 font-mono text-cyan-300">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Rating: {r.forecastRating}/100</span>
                </div>
              </div>

              <p className="text-slate-300 text-xs font-medium italic">"{r.statusSummary}"</p>

              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Key Recommendations
                </span>
                {r.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start space-x-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800 text-slate-300">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
