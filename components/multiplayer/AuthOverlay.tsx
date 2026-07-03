/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */

import React, { useState, useEffect } from 'react';
import { authService, DEV_ACCOUNTS, PlayerProfile } from '../../services/social/AuthService';
import { BrandLogo } from '../BrandLogo';

interface AuthOverlayProps {
  onAuthenticated: () => void;
}

export const AuthOverlay: React.FC<AuthOverlayProps> = ({ onAuthenticated }) => {
  const [profile, setProfile] = useState<PlayerProfile | null>(authService.getCurrentProfile());

  useEffect(() => {
    // If already authenticated by some auto-login logic, skip
    if (profile) {
      onAuthenticated();
    }
  }, [profile, onAuthenticated]);

  const handleDevLogin = (id: string) => {
    authService.loginAsDev(id);
    setProfile(authService.getCurrentProfile());
    onAuthenticated();
  };

  const handleGuestLogin = () => {
    authService.loginAsGuest();
    setProfile(authService.getCurrentProfile());
    onAuthenticated();
  };

  if (profile) return null; // Hide overlay if authenticated

  return (
    <div className="absolute inset-0 z-[200] bg-[#070b14]/95 flex flex-col items-center justify-center p-6 text-slate-200">
      <div className="w-full max-w-md bg-[#0b1220] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        
        <div className="p-6 border-b border-slate-800 flex flex-col items-center text-center">
          <BrandLogo className="w-24 h-auto mb-3" />
          <p className="text-xs font-bold text-cyan-500 uppercase tracking-widest mt-1">Multiplayer Node Authentication</p>
        </div>

        <div className="p-6 flex flex-col gap-6">
          
          <div className="flex flex-col gap-3">
            <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Developer Environment</h3>
            {DEV_ACCOUNTS.map(dev => (
              <button 
                key={dev.id}
                onClick={() => handleDevLogin(dev.id)}
                className="w-full flex items-center justify-between bg-slate-900 border border-slate-700 hover:border-cyan-500/50 p-3 rounded-xl transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-cyan-900 border border-cyan-500 flex items-center justify-center text-cyan-400 font-black text-sm">
                    {dev.name.charAt(0)}
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">{dev.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">ID: {dev.id}</span>
                  </div>
                </div>
                <div className="text-[10px] font-bold bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">DEV</div>
              </button>
            ))}
          </div>

          <div className="h-px w-full bg-slate-800 relative">
            <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0b1220] px-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
              OR
            </div>
          </div>

          <button 
            onClick={handleGuestLogin}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3 rounded-xl shadow-lg transition-all border border-emerald-400 cursor-pointer"
          >
            Play as Guest
          </button>
        </div>

        <div className="bg-slate-950 p-4 text-center text-[10px] text-slate-500 font-mono">
          Connecting to LocalServerHost via Simulated WebSocket...
        </div>
      </div>
    </div>
  );
};
