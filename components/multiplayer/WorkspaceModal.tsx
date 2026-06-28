import React, { useState, useEffect } from 'react';
import { workspaceService } from '../../services/workspace';
import { Workspace, WorkspaceRole, WorkspaceMemberInfo } from '../../types/workspace';
import { Users, Shield, UserPlus, Award, LogOut, Check, X, Copy } from 'lucide-react';

interface WorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_ROLES: WorkspaceRole[] = [
  'Owner', 'Administrator', 'Mayor', 'Deputy Mayor', 'City Planner',
  'Transport Manager', 'Utility Manager', 'Economy Manager',
  'Environment Manager', 'Emergency Manager', 'Analyst', 'Viewer'
];

export const WorkspaceModal: React.FC<WorkspaceModalProps> = ({ isOpen, onClose }) => {
  const [workspace, setWorkspace] = useState<Workspace | null>(workspaceService.getCurrentWorkspace());
  const [inviteCode, setInviteCode] = useState('');
  const [newWsName, setNewWsName] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setWorkspace(workspaceService.getCurrentWorkspace());
    }
  }, [isOpen]);

  if (!isOpen || !workspace) return null;

  const currentMember = workspace.members['local-player-uid'] || Object.values(workspace.members)[0];
  const isOwner = currentMember?.role === 'Owner';
  const canManageRoles = workspaceService.hasPermission('MANAGE_ROLES');

  const handleCopyInviteCode = () => {
    navigator.clipboard.writeText(workspace.inviteCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleJoinByCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    const joined = await workspaceService.joinWorkspaceByCode(inviteCode.trim());
    if (joined) {
      setWorkspace(joined);
      setStatusMessage(`Successfully joined ${joined.name}!`);
      setInviteCode('');
    } else {
      setStatusMessage("Invalid invite code or unable to join workspace.");
    }
  };

  const handleCreateNewWs = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWsName.trim()) return;
    const created = await workspaceService.createWorkspace(newWsName.trim());
    setWorkspace(created);
    setStatusMessage(`Created workspace ${created.name}!`);
    setNewWsName('');
  };

  const handleRoleChange = async (targetUid: string, role: WorkspaceRole) => {
    const success = await workspaceService.updateMemberRole(targetUid, role);
    if (success) {
      setWorkspace({ ...workspaceService.getCurrentWorkspace()! });
      setStatusMessage("Updated member role successfully.");
    }
  };

  const handleTransferOwnership = async (targetUid: string) => {
    if (!window.confirm("Are you sure you want to transfer ownership? You will become an Administrator.")) return;
    const success = await workspaceService.transferOwnership(targetUid);
    if (success) {
      setWorkspace({ ...workspaceService.getCurrentWorkspace()! });
      setStatusMessage("Ownership transferred!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-900 to-indigo-900 p-6 flex justify-between items-center border-b border-cyan-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-cyan-500/20 rounded-xl border border-cyan-400/30">
              <Users className="w-6 h-6 text-cyan-300" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-wide">{workspace.name}</h2>
              <p className="text-xs text-cyan-300/80 flex items-center gap-2 mt-1">
                <span>Active City ID: <span className="font-mono text-white">{workspace.activeCityId}</span></span>
                <span>•</span>
                <span>Your Role: <span className="font-semibold text-emerald-400">{currentMember?.role}</span></span>
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Status Alert */}
        {statusMessage && (
          <div className="bg-cyan-950/80 border-b border-cyan-800/50 px-6 py-2 text-cyan-200 text-xs flex justify-between items-center">
            <span>{statusMessage}</span>
            <button onClick={() => setStatusMessage(null)} className="text-cyan-400 hover:text-white">Dismiss</button>
          </div>
        )}

        {/* Body content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200">
          
          {/* Invite Code Bar */}
          <div className="bg-slate-800/80 border border-slate-700/80 p-4 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace Invite Code</span>
              <div className="text-xl font-mono font-bold text-cyan-400 tracking-widest mt-0.5">{workspace.inviteCode}</div>
            </div>
            <button
              onClick={handleCopyInviteCode}
              className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-md active:scale-95"
            >
              {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCode ? 'Copied Code!' : 'Copy Code'}</span>
            </button>
          </div>

          {/* Member Roster */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Workspace Roster ({Object.keys(workspace.members).length})</span>
            </h3>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {Object.values(workspace.members).map((m: WorkspaceMemberInfo) => (
                <div key={m.uid} className="bg-slate-800/50 border border-slate-700/50 p-3 rounded-xl flex items-center justify-between hover:border-slate-600 transition-all">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-950 border border-indigo-500/30 flex items-center justify-center font-bold text-indigo-300 text-sm">
                      {m.displayName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-white flex items-center gap-2 text-sm">
                        <span>{m.displayName}</span>
                        {m.role === 'Owner' && <Award className="w-4 h-4 text-amber-400" />}
                      </div>
                      <div className="text-xs text-slate-400">Joined {new Date(m.joinedAt).toLocaleDateString()}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    {canManageRoles && m.role !== 'Owner' ? (
                      <select
                        value={m.role}
                        onChange={(e) => handleRoleChange(m.uid, e.target.value as WorkspaceRole)}
                        className="bg-slate-900 border border-slate-700 text-cyan-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-cyan-500"
                      >
                        {ALL_ROLES.map(r => (
                          <option key={r} value={r} disabled={r === 'Owner'}>{r}</option>
                        ))}
                      </select>
                    ) : (
                      <span className="text-xs px-3 py-1 bg-slate-900 border border-slate-700 rounded-lg text-cyan-400 font-medium">
                        {m.role}
                      </span>
                    )}

                    {isOwner && m.uid !== currentMember.uid && (
                      <button
                        onClick={() => handleTransferOwnership(m.uid)}
                        className="text-xs text-amber-400 hover:text-amber-300 hover:bg-amber-950/40 px-2.5 py-1 rounded-md border border-amber-500/30 transition-all"
                        title="Transfer Ownership"
                      >
                        Transfer Owner
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Join or Create workspace tab footer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
            {/* Join */}
            <form onSubmit={handleJoinByCode} className="bg-slate-800/30 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Join Another Workspace</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 8-char Code"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-xs px-3 py-2 rounded-lg text-white flex-1 focus:outline-none focus:border-cyan-500"
                />
                <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all">
                  Join
                </button>
              </div>
            </form>

            {/* Create */}
            <form onSubmit={handleCreateNewWs} className="bg-slate-800/30 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Create New Workspace</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Workspace Name"
                  value={newWsName}
                  onChange={(e) => setNewWsName(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-xs px-3 py-2 rounded-lg text-white flex-1 focus:outline-none focus:border-cyan-500"
                />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all">
                  Create
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};
