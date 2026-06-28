import React, { useState, useEffect } from 'react';
import { realtimeMultiplayerEngine, RemoteUserPresence, TileLockInfo } from '../../services/multiplayer';
import { Users, Lock, Wifi } from 'lucide-react';

interface PresenceBarProps {
  onOpenWorkspaceModal: () => void;
}

export const PresenceBar: React.FC<PresenceBarProps> = ({ onOpenWorkspaceModal }) => {
  const [presences, setPresences] = useState<RemoteUserPresence[]>([]);
  const [locks, setLocks] = useState<Record<string, TileLockInfo>>({});

  useEffect(() => {
    const unsubPresence = realtimeMultiplayerEngine.onPresenceUpdated((newPresences) => {
      setPresences(newPresences);
    });
    const unsubLocks = realtimeMultiplayerEngine.onLocksUpdated((newLocks) => {
      setLocks(newLocks);
    });

    return () => {
      unsubPresence();
      unsubLocks();
    };
  }, []);

  const activeLockCount = Object.keys(locks).length;

  return (
    <div className="bg-slate-950/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between text-slate-100 shadow-2xl z-30 gap-2.5 w-full">
      
      {/* Active Mayors & Presence avatars */}
      <div className="flex items-center space-x-3 flex-wrap gap-y-2">
        <button
          onClick={onOpenWorkspaceModal}
          className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 px-3.5 py-2 rounded-xl text-cyan-300 font-extrabold text-xs sm:text-sm md:text-base transition-all shadow-md active:scale-95 cursor-pointer"
        >
          <Users className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" />
          <span>Team Workspace</span>
        </button>

        <div className="h-5 w-px bg-slate-700 hidden sm:block" />

        <div className="flex items-center space-x-2">
          <span className="text-slate-300 font-bold text-xs sm:text-sm hidden md:inline">Live Mayors:</span>
          {presences.length === 0 ? (
            <span className="text-slate-300 font-bold text-xs sm:text-sm bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-800">Solo Mode (Local)</span>
          ) : (
            presences.map(p => (
              <div 
                key={p.uid} 
                className="relative group flex items-center bg-slate-800/90 border border-slate-700 rounded-full px-3 py-1 text-xs sm:text-sm text-white font-bold"
                title={`${p.displayName} (Tool: ${p.currentTool || 'none'})`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse mr-2 shrink-0" />
                <span>{p.displayName}</span>
                {p.currentTool && p.currentTool !== 'none' && (
                  <span className="ml-2 text-xs text-cyan-300 font-mono bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800/60">
                    {p.currentTool}
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Connection Status & Object Lock telemetry */}
      <div className="flex items-center space-x-3">
        {activeLockCount > 0 && (
          <div className="flex items-center space-x-2 bg-amber-950/80 border border-amber-500/60 px-3 py-1.5 rounded-xl text-amber-300 animate-pulse">
            <Lock className="w-4 h-4 shrink-0" />
            <span className="font-mono text-xs sm:text-sm font-bold">{activeLockCount} Tile Lock{activeLockCount > 1 ? 's' : ''} Active</span>
          </div>
        )}

        <div className="flex items-center space-x-2 text-emerald-300 font-extrabold text-xs sm:text-sm bg-emerald-950/80 border border-emerald-500/40 px-3 py-1.5 rounded-xl shadow">
          <Wifi className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="hidden sm:inline">Multiplayer Live</span>
        </div>
      </div>

    </div>
  );
};
