/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */
import React, { useState, useEffect } from 'react';
import { CityStats } from '../types';
import { historyService, HistoryEvent } from '../services/history';
import { advisorService, AdvisorMessage } from '../services/advisors';
import { governmentService } from '../services/government';
import { CityAnalytics } from './CityAnalytics';
import { BrandLogo } from './BrandLogo';

interface MayorDashboardProps {
  stats: CityStats;
  era: number;
  level: number;
  onClose: () => void;
  history: any[]; // Used for the chart in CityAnalytics
}

export const MayorDashboard: React.FC<MayorDashboardProps> = ({ stats, era, level, onClose, history }) => {
  const [activeNav, setActiveNav] = useState('Overview');
  const [historyEvents, setHistoryEvents] = useState<HistoryEvent[]>([]);
  const [advisorMsgs, setAdvisorMsgs] = useState<AdvisorMessage[]>([]);
  
  // Tax Sliders State
  const [taxRate, setTaxRate] = useState(governmentService.getState().taxRate * 100);

  useEffect(() => {
    // Initial fetch
    setHistoryEvents(historyService.getEvents());
    setAdvisorMsgs(advisorService.getMessages());

    // Listeners
    const unsubHistory = historyService.getState(); // actually need eventBus
    // We'll just rely on periodic refresh or re-renders for now for simplicity, 
    // or set up an interval to grab latest if eventBus isn't deeply wired in this component yet.
    const interval = setInterval(() => {
      setHistoryEvents(historyService.getEvents());
      setAdvisorMsgs(advisorService.getMessages());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleTaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRate = parseInt(e.target.value, 10);
    setTaxRate(newRate);
    governmentService.setTaxRate(newRate / 100);
  };

  const navItems = ['Overview', 'Population', 'Economy', 'Research', 'Government', 'Companies'];

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex flex-col font-sans text-slate-200 overflow-hidden select-none">
      
      {/* --- TOP BAR --- */}
      <div className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 shrink-0 shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-1">
              <BrandLogo className="w-8 h-8 shrink-0" />
              <h1 className="text-xl font-black text-white tracking-tight">AtherionHQ Command Center</h1>
            </div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Era {era} | Level {level}
            </span>
          </div>
          
          <div className="h-8 w-px bg-slate-700 mx-2"></div>
          
          <div className="flex gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Treasury</span>
              <span className="text-sm font-black text-emerald-400">${stats.money.toLocaleString()}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Citizens</span>
              <span className="text-sm font-black text-blue-400">{stats.population.toLocaleString()}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Date</span>
              <span className="text-sm font-black text-amber-300">Day {stats.day}</span>
            </div>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full border border-slate-700 hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* --- LEFT PANEL (NAV) --- */}
        <div className="w-56 border-r border-slate-800 bg-slate-900/30 flex flex-col p-4 shrink-0 overflow-y-auto no-scrollbar">
          <h3 className="text-xs font-black uppercase text-slate-500 tracking-widest mb-4 px-2">City Administration</h3>
          <div className="flex flex-col gap-1">
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`px-3 py-2 rounded-lg text-sm font-bold transition-all text-left cursor-pointer ${
                  activeNav === item 
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {activeNav === 'Government' && (
            <div className="mt-8 px-2 flex flex-col gap-4 animate-in fade-in">
              <h3 className="text-xs font-black uppercase text-amber-500 tracking-widest">Tax & Budget</h3>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>Global Tax Rate</span>
                  <span className="text-amber-400">{taxRate}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="50" 
                  value={taxRate} 
                  onChange={handleTaxChange}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* --- CENTER (ANALYTICS & CONTENT) --- */}
        <div className="flex-1 flex flex-col relative overflow-y-auto p-6">
          <h2 className="text-2xl font-black mb-6 border-b border-slate-800 pb-2">{activeNav}</h2>
          
          {activeNav === 'Overview' && (
            <div className="h-[400px] w-full relative bg-slate-900/40 rounded-xl border border-slate-700/50 overflow-hidden">
              {/* Embed the interactive charts directly inside the center panel */}
              <CityAnalytics history={history} onClose={() => {}} inline />
            </div>
          )}

          {activeNav !== 'Overview' && (
            <div className="flex-1 flex items-center justify-center text-slate-500 italic">
              Detailed {activeNav.toLowerCase()} widgets are under construction.
            </div>
          )}
        </div>

        {/* --- RIGHT PANEL (AI ADVISORS) --- */}
        <div className="w-80 border-l border-slate-800 bg-slate-900/30 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-800 bg-slate-900/50">
            <h3 className="text-xs font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              AI Advisors
            </h3>
          </div>
          <div className="flex-1 p-4 overflow-y-auto no-scrollbar flex flex-col gap-3">
            {advisorMsgs.length === 0 ? (
              <div className="text-xs text-slate-500 text-center mt-10">No critical advisories at this time. City is stable.</div>
            ) : (
              advisorMsgs.map(msg => (
                <div key={msg.id} className={`p-3 rounded-lg border shadow-md ${
                  msg.severity === 'critical' ? 'bg-red-950/40 border-red-500/50' :
                  msg.severity === 'high' ? 'bg-orange-950/40 border-orange-500/50' :
                  'bg-blue-950/40 border-blue-500/50'
                }`}>
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px] font-black uppercase tracking-wider ${
                      msg.severity === 'critical' ? 'text-red-400' : 'text-orange-400'
                    }`}>{msg.category} Advisor</span>
                    <button onClick={() => advisorService.dismissMessage(msg.id)} className="text-slate-500 hover:text-white cursor-pointer">✕</button>
                  </div>
                  <p className="text-sm font-bold text-slate-200 mb-1">{msg.message}</p>
                  <p className="text-xs text-slate-400 italic">" {msg.recommendation} "</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* --- BOTTOM (CITY HISTORY TIMELINE) --- */}
      <div className="h-48 border-t border-slate-800 bg-[#070b14] shrink-0 flex flex-col shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-10">
        <div className="p-2 border-b border-slate-800/50 bg-slate-900/40 shrink-0">
          <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4">City History & Timeline</h3>
        </div>
        <div className="flex-1 flex overflow-x-auto items-center px-6 gap-6 no-scrollbar pb-2">
          {historyEvents.length === 0 ? (
            <div className="text-sm text-slate-600 italic">No historical events recorded yet.</div>
          ) : (
            historyEvents.map((ev, i) => (
              <div key={ev.id} className="relative flex flex-col min-w-[200px] shrink-0 group">
                {/* Timeline Line connecting nodes */}
                {i !== historyEvents.length - 1 && (
                  <div className="absolute top-[9px] left-[100px] w-[calc(100%+24px)] h-0.5 bg-slate-800 -z-10 group-hover:bg-cyan-900 transition-colors"></div>
                )}
                
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-cyan-500 border-4 border-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
                  <span className="text-xs font-black text-cyan-400">Day {ev.day}</span>
                </div>
                <div className="bg-slate-900/80 border border-slate-700 p-3 rounded-lg hover:border-cyan-500/50 transition-colors cursor-default">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">{ev.type.replace('_', ' ')}</div>
                  <div className="text-sm font-bold text-white mb-0.5">{ev.title}</div>
                  <div className="text-xs text-slate-400 line-clamp-2">{ev.description}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};
