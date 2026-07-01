import React, { useState, useEffect } from 'react';
import { votingService, GovernanceProposal } from '../../services/social/VotingService';
import { Vote, CheckCircle2, XCircle, Clock, Plus, X } from 'lucide-react';

const governanceVotingService = votingService as any;

interface WorkspaceVotingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WorkspaceVotingModal: React.FC<WorkspaceVotingModalProps> = ({ isOpen, onClose }) => {
  const [proposals, setProposals] = useState<GovernanceProposal[]>([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState<GovernanceProposal['category']>('infrastructure');

  useEffect(() => {
    const unsub = governanceVotingService.onProposalsUpdated(p => setProposals([...p]));
    return () => unsub();
  }, []);

  if (!isOpen) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;
    await governanceVotingService.createProposal(title.trim(), desc.trim(), category);
    setTitle('');
    setDesc('');
  };

  const handleVote = async (id: string, vote: 'yes' | 'no') => {
    await governanceVotingService.castVote(id, vote);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900 to-purple-900 p-5 flex justify-between items-center border-b border-indigo-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-indigo-500/20 rounded-xl border border-indigo-400/30">
              <Vote className="w-6 h-6 text-indigo-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide">Workspace Governance Council</h2>
              <p className="text-xs text-indigo-200/80">Democratic voting on major infrastructure, budget, and expansion initiatives</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200 text-xs">
          
          {/* Active Proposals */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Active Proposals</h3>
            <div className="space-y-3">
              {proposals.map(p => (
                <div key={p.id} className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/40 mb-1 inline-block">
                        {p.category}
                      </span>
                      <h4 className="text-sm font-bold text-white">{p.title}</h4>
                      <p className="text-slate-300 text-xs mt-1">{p.description}</p>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                      p.status === 'passed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/50' : 'bg-amber-950 text-amber-300 border border-amber-800/50'
                    }`}>
                      {p.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Voting stats */}
                  <div className="flex justify-between items-center bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <div className="flex space-x-4">
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Yes: {p.votesYes}
                      </span>
                      <span className="text-rose-400 font-semibold flex items-center gap-1">
                        <XCircle className="w-4 h-4" /> No: {p.votesNo}
                      </span>
                    </div>
                    <span className="text-slate-400 text-[11px]">Threshold: {p.threshold}%</span>
                  </div>

                  {p.status === 'active' && (
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleVote(p.id, 'yes')}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 rounded-lg transition-all"
                      >
                        Vote Yes
                      </button>
                      <button 
                        onClick={() => handleVote(p.id, 'no')}
                        className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-semibold py-2 rounded-lg transition-all"
                      >
                        Vote No
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submit Proposal */}
          <form onSubmit={handleCreate} className="bg-slate-800/30 border border-slate-800 p-4 rounded-xl space-y-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Plus className="w-4 h-4 text-indigo-400" /> Draft Governance Proposal
            </span>
            <div>
              <input 
                type="text" 
                placeholder="Proposal Title (e.g., Construct High-Speed Rail)" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <textarea 
                placeholder="Detailed description and budget impact..." 
                value={desc} 
                onChange={(e) => setDesc(e.target.value)}
                rows={2}
                className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-lg transition-all shadow-sm">
              Submit Council Proposal
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
