/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { ProgressionState, progressionService } from '../../services/progression';
import { storytellerService } from '../../engine/storyteller/StorytellerService';
import { OPENING_CINEMATIC_SEQUENCE } from '../../engine/storyteller/sequences/OpeningCinematic';
import { FIRST_BUILDING_SEQUENCE } from '../../engine/storyteller/sequences/FirstBuilding';
import { PROGRESSION_CONFIG } from '../../config/progression/progression.config';
import { BUILDINGS } from '../../constants';

interface LibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  progression: ProgressionState;
}

export const LibraryModal: React.FC<LibraryModalProps> = ({ isOpen, onClose, progression }) => {
  const [activeTab, setActiveTab] = useState('Overview');

  if (!isOpen) return null;

  const tabs = [
    { id: 'Overview', icon: '📖' },
    { id: 'Progression', icon: '⭐' },
    { id: 'Eras', icon: '🏛️' },
    { id: 'Chronicles', icon: '📜' },
    { id: 'Buildings', icon: '🏗️' },
    { id: 'Resources', icon: '📦' },
    { id: 'Technologies', icon: '🔬' },
    { id: 'Achievements', icon: '🏆' },
    { id: 'Statistics', icon: '📊' },
    { id: 'Settings', icon: '⚙️' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Progression':
        return (
          <div className="flex flex-col gap-6 animate-in fade-in">
            <h3 className="text-2xl font-black text-white">Progression Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">Current Era</span>
                <div className="text-4xl text-amber-400 font-black mt-2">Era {progression.era}</div>
                <div className="text-sm text-slate-300 mt-1">{PROGRESSION_CONFIG.ERAS[progression.era]?.name}</div>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">Current Level</span>
                <div className="text-4xl text-white font-black mt-2">Level {progression.level}</div>
                <div className="text-sm text-slate-300 mt-1">Max Level: {PROGRESSION_CONFIG.MAX_LEVEL}</div>
              </div>
            </div>
            
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex flex-col gap-2">
              <div className="flex justify-between text-sm font-bold text-slate-400">
                <span>{progression.xp.toLocaleString()} XP</span>
                <span>{progressionService.getNextLevelXp().toLocaleString()} XP Required</span>
              </div>
              <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-700">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300" 
                  style={{ width: `${progressionService.getProgressPercentage()}%` }}
                ></div>
              </div>
              <div className="text-right text-cyan-400 text-xs font-bold mt-1">
                {progressionService.getProgressPercentage().toFixed(1)}% to Next Level
              </div>
            </div>
          </div>
        );

      case 'Eras':
        return (
          <div className="flex flex-col gap-4 animate-in fade-in h-full overflow-y-auto pr-2">
            <h3 className="text-2xl font-black text-white sticky top-0 bg-[#0f172a] pb-2 z-10">Era Timeline</h3>
            {Object.values(PROGRESSION_CONFIG.ERAS).map(era => {
              const isCompleted = progression.completedEras.includes(era.id);
              const isCurrent = progression.era === era.id;
              const isLocked = !isCompleted && !isCurrent;
              
              return (
                <div key={era.id} className={`p-4 rounded-xl border ${isCurrent ? 'bg-amber-900/20 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : isCompleted ? 'bg-slate-800/80 border-emerald-500/30' : 'bg-slate-900/50 border-slate-800 opacity-70'}`}>
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span className={`text-xl font-black ${isCurrent ? 'text-amber-400' : isCompleted ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {era.name} {isLocked && '🔒'} {isCompleted && '✓'}
                      </span>
                      <span className="text-sm text-slate-400">Levels {era.startLevel} - {era.endLevel}</span>
                    </div>
                    {isCurrent && <span className="bg-amber-500 text-amber-950 text-xs font-black px-2 py-1 rounded uppercase tracking-wider">Current</span>}
                  </div>
                  <p className="text-sm text-slate-300 mt-2 italic">"{era.description}"</p>
                </div>
              );
            })}
          </div>
        );

      case 'Chronicles':
        const memory = storytellerService.chronicleManager.getMemory();
        const allSequences = [OPENING_CINEMATIC_SEQUENCE, FIRST_BUILDING_SEQUENCE];
        
        return (
          <div className="flex flex-col gap-4 animate-in fade-in h-full overflow-y-auto pr-2">
            <h3 className="text-2xl font-black text-white sticky top-0 bg-[#0f172a] pb-2 z-10">Chronicles of Atherion</h3>
            <p className="text-sm text-slate-400 mb-2">Relive the defining moments of your city's history.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allSequences.map(seq => {
                const isUnlocked = memory.seenDialogues.includes(seq.dialogues[0]?.id) || memory.introductionCompleted;
                return (
                  <div key={seq.id} className={`p-5 rounded-xl border flex flex-col ${isUnlocked ? 'bg-slate-800/80 border-cyan-700/50 hover:border-cyan-500/80 transition-colors' : 'bg-slate-900 border-slate-800 opacity-50'}`}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-white text-lg">{isUnlocked ? '📖 ' + seq.id.replace(/_/g, ' ') : '🔒 Unknown Legend'}</span>
                    </div>
                    {isUnlocked ? (
                      <>
                        <p className="text-sm text-slate-300 italic mb-4">"{seq.dialogues[0]?.fallbackText}"</p>
                        <button 
                          onClick={() => {
                            onClose();
                            storytellerService.sequenceManager.playSequence(seq);
                            if (seq.isCinematic) {
                               import('../../engine/events/EventBus').then(({ eventBus }) => {
                                  eventBus.emit('STORYTELLER_CINEMATIC_START', { sequenceId: seq.id });
                               });
                            }
                          }}
                          className="mt-auto self-start px-4 py-2 bg-cyan-900/50 hover:bg-cyan-800/80 text-cyan-200 text-xs font-bold uppercase tracking-wider rounded border border-cyan-700 transition-colors"
                        >
                          Replay Memory
                        </button>
                      </>
                    ) : (
                      <p className="text-sm text-slate-500 italic mt-auto">Keep playing to unlock this chronicle.</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'Buildings':
        return (
          <div className="flex flex-col gap-4 animate-in fade-in h-full overflow-y-auto pr-2">
            <h3 className="text-2xl font-black text-white sticky top-0 bg-[#0f172a] pb-2 z-10">Building Encyclopedia</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(PROGRESSION_CONFIG.UNLOCKS.BUILDINGS).map(([type, config]) => {
                if (type === 'None') return null; // Skip bulldoze
                
                const bConfig = BUILDINGS[type as keyof typeof BUILDINGS];
                const isUnlocked = progression.unlockedBuildings.includes(type as any);
                
                return (
                  <div key={type} className={`p-4 rounded-xl border ${isUnlocked ? 'bg-slate-800/80 border-slate-600' : 'bg-slate-900 border-slate-800 opacity-60 relative overflow-hidden'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-white flex items-center gap-2">
                        {isUnlocked ? '🏗️' : '🔒'} {bConfig.name}
                      </span>
                      <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded font-mono font-bold">
                        Lvl {config.unlockedAtLevel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mb-3">{bConfig.description}</p>
                    <div className="flex justify-between text-xs font-mono font-bold">
                      <span className="text-rose-400">Cost: ${bConfig.cost}</span>
                      {bConfig.incomeGen > 0 && <span className="text-emerald-400">Inc: +${bConfig.incomeGen}</span>}
                    </div>
                    {!isUnlocked && (
                      <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center backdrop-blur-[1px]">
                        <span className="text-slate-400 font-bold text-sm bg-slate-900 px-3 py-1 rounded-full border border-slate-700">
                          Unlocks at Level {config.unlockedAtLevel}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'Statistics':
        return (
          <div className="flex flex-col gap-6 animate-in fade-in">
            <h3 className="text-2xl font-black text-white">Lifetime Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Money Earned</span>
                <div className="text-xl text-emerald-400 font-black mt-1">${progression.statistics.moneyEarned.toLocaleString()}</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Buildings Built</span>
                <div className="text-xl text-cyan-400 font-black mt-1">{progression.statistics.buildingsBuilt.toLocaleString()}</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Cities Created</span>
                <div className="text-xl text-purple-400 font-black mt-1">{progression.statistics.citiesCreated.toLocaleString()}</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Current Era</span>
                <div className="text-xl text-amber-400 font-black mt-1">Era {progression.era}</div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 italic animate-in fade-in">
            Select a category from the sidebar to view encyclopedia contents.
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0f172a] w-11/12 h-[85vh] max-w-6xl border border-slate-700/80 rounded-2xl shadow-2xl flex overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Sidebar */}
        <div className="w-64 bg-[#0a0f1d] border-r border-slate-800 flex flex-col p-4">
          <div className="flex items-center gap-3 mb-8 px-2">
            <span className="text-3xl">📚</span>
            <span className="text-xl font-black text-white tracking-wide">Library</span>
          </div>
          
          <div className="flex flex-col gap-1 overflow-y-auto pr-2 custom-scrollbar flex-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all text-left ${
                  activeTab === tab.id 
                    ? 'bg-cyan-900/40 text-cyan-300 border border-cyan-500/30' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                {tab.id}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 relative flex flex-col">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-rose-900/50 text-slate-400 hover:text-rose-400 rounded-full transition-colors font-bold z-20 border border-transparent hover:border-rose-800/50"
          >
            ✕
          </button>
          
          <div className="flex-1 h-full overflow-hidden">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};
