/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { teamService, Team, TeamRole } from '../../services/social/TeamService';
import { authService } from '../../services/social/AuthService';
import { Users, Shield, Copy, Check, X } from 'lucide-react';
import { eventBus } from '../../engine/events/EventBus';

interface TeamDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_ROLES: TeamRole[] = [
  'Founder', 'Leader', 'Co-Leader', 'Officer', 'Architect', 
  'Economy Manager', 'Research Manager', 'Member', 'Guest'
];

export const TeamDashboard: React.FC<TeamDashboardProps> = ({ isOpen, onClose }) => {
  const [team, setTeam] = useState<Team | null>(teamService.getCurrentTeam());
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTeam(teamService.getCurrentTeam());
    }

    const handler = (newTeam: Team) => setTeam({ ...newTeam });
    eventBus.on('TEAM_STATE_CHANGED', handler);
    return () => {
      eventBus.off('TEAM_STATE_CHANGED', handler);
    };
  }, [isOpen]);

  if (!isOpen || !team) return null;

  const profile = authService.getCurrentProfile();
  const myMember = profile ? team.members[profile.id] : null;
  const myPerms = teamService.getMyPermissions();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(team.inviteCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleRoleChange = (uid: string, newRole: string) => {
    teamService.updateRole(uid, newRole as TeamRole);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0b1220] border border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-teal-900 p-6 flex justify-between items-center border-b border-emerald-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
              <Users className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-wide">{team.name}</h2>
              <p className="text-xs text-emerald-300/80 flex items-center gap-2 mt-1">
                <span>Team ID: <span className="font-mono text-white">{team.id}</span></span>
                <span>•</span>
                <span>Your Role: <span className="font-semibold text-cyan-400">{myMember?.role}</span></span>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200">
          
          {/* Invite Code */}
          <div className="bg-slate-800/80 border border-slate-700/80 p-4 rounded-xl flex justify-between items-center">
            <div>
              <span className="text-xs font-semibold uppercase text-slate-400">Team Invite Code</span>
              <div className="text-xl font-mono font-bold text-emerald-400 mt-0.5">{team.inviteCode}</div>
            </div>
            <button onClick={handleCopyCode} className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold transition-all">
              {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          {/* Members */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Team Roster ({Object.keys(team.members).length})</span>
            </h3>
            <div className="space-y-2">
              {Object.values(team.members).map(m => (
                <div key={m.id} className="bg-slate-800/50 border border-slate-700/50 p-3 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-600 flex items-center justify-center font-bold text-white text-sm">
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{m.name}</div>
                      <div className="text-xs text-slate-400">Joined {new Date(m.joinedAt).toLocaleDateString()}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    {myPerms?.canKick && m.role !== 'Founder' ? (
                      <select
                        value={m.role}
                        onChange={(e) => handleRoleChange(m.id, e.target.value)}
                        className="bg-slate-900 border border-slate-700 text-emerald-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-emerald-500"
                      >
                        {ALL_ROLES.map(r => (
                          <option key={r} value={r} disabled={r === 'Founder'}>{r}</option>
                        ))}
                      </select>
                    ) : (
                      <span className="text-xs px-3 py-1 bg-slate-900 border border-slate-700 rounded-lg text-emerald-400 font-medium">
                        {m.role}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
