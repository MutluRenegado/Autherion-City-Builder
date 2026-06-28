import React, { useState, useEffect } from 'react';
import { realtimeMultiplayerEngine, RemoteUserPresence, TileLockInfo } from '../../services/multiplayer';
import { Users, Lock, Wifi, WifiOff, Shield } from 'lucide-react';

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
    <div className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-2 flex items-center justify-between text-slate-200 text-xs shadow-md z-30">
      
      {/* Active Mayors & Presence avatars */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onOpenWorkspaceModal}
          className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg text-cyan-300 font-semibold transition-all shadow-sm"
        >
          <Users className="w-4 h-4 text-cyan-400" />
          <span>Team Workspace</span>
        </button>

        <div className="h-4 w-px bg-slate-700 hidden sm:block" />

        <div className="flex items-center space-x-1.5">
          <span className="text-slate-400 font-medium hidden md:inline">Live Mayors:</span>
          {presences.length === 0 ? (
            <span className="text-slate-400 italic">Solo Mode (Local)</span>
          ) : (
            presences.map(p => (
              <div 
                key={p.uid} 
                className="relative group flex items-center bg-slate-800/80 border border-slate-700/60 rounded-full px-2.5 py-1 text-xs text-white"
                title={`${p.displayName} (Tool: ${p.currentTool || 'none'})`}
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1.5" />
                <span className="font-medium">{p.displayName}</span>
                {p.currentTool && p.currentTool !== 'none' && (
                  <span className="ml-1.5 text-[10px] text-cyan-300 font-mono bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800/40">
                    {p.currentTool}
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Connection Status & Object Lock telemetry */}
      <div className="flex items-center space-x-4">
        {activeLockCount > 0 && (
          <div className="flex items-center space-x-1.5 bg-amber-950/60 border border-amber-500/40 px-2.5 py-1 rounded-lg text-amber-300 animate-pulse">
            <Lock className="w-3.5 h-3.5" />
            <span className="font-mono text-[11px] font-semibold">{activeLockCount} Tile Lock{activeLockCount > 1 ? 's' : ''} Active</span>
          </div>
        )}

        <div className="flex items-center space-x-1.5 text-emerald-400 font-medium bg-emerald-950/30 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
          <Wifi className="w-3.5 h-3.5" />
          <span className="text-[11px] hidden sm:inline">Multiplayer Live</span>
        </div>
      </div>

    </div>
  );
};
