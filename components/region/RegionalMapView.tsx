import React, { useState } from 'react';
import { Globe, Shield, Zap, Droplet, Users, Trophy, X } from 'lucide-react';

interface RegionalMapViewProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegionalMapView: React.FC<RegionalMapViewProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const cities = [
    { name: 'AtherionHQ Central', pop: '142,500', gdp: '$4.2B', happiness: '92%', status: 'Your Metropolis' },
    { name: 'HydroGrid Valley', pop: '88,200', gdp: '$2.8B', happiness: '88%', status: 'Connected via Rail & Grid' },
    { name: 'Aqua Pure Springs', pop: '64,100', gdp: '$1.9B', happiness: '95%', status: 'Water Partner' },
    { name: 'Silicon Pines Tech Hub', pop: '110,400', gdp: '$3.7B', happiness: '90%', status: 'Research Partner' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-900 to-cyan-900 p-5 flex justify-between items-center border-b border-teal-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-teal-500/20 rounded-xl border border-teal-400/30">
              <Globe className="w-6 h-6 text-teal-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide">Regional Network World Map</h2>
              <p className="text-xs text-teal-200/80">Regional economic competition, shared highway/power infrastructure, and global leaderboards</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-slate-200 text-xs">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-400" /> Regional City Leaderboard & Status
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cities.map((c, i) => (
              <div key={c.name} className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl space-y-2 hover:border-teal-500/50 transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-teal-400 font-mono font-bold">RANK #{i + 1}</span>
                    <h4 className="font-bold text-white text-sm">{c.name}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-900 px-2 py-1 rounded border border-slate-700 text-slate-300">{c.status}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700/50 text-[11px]">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Population</span>
                    <span className="font-bold text-white">{c.pop}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Annual GDP</span>
                    <span className="font-bold text-emerald-400">{c.gdp}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Happiness</span>
                    <span className="font-bold text-cyan-300">{c.happiness}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
