import React, { useState } from 'react';
import { Settings, Volume2, Monitor, Shield, HelpCircle, User, FileText, X, Check, Globe, Award, Lock } from 'lucide-react';
import { soundManager, AudioSettings } from '../services/soundManager';
import { LegalCenterModal } from './LegalCenterModal';
import { engine } from '../engine/EngineCore';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'graphics' | 'audio' | 'account' | 'support'>('graphics');
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => soundManager.getSettings());
  const [shadows, setShadows] = useState('high');
  const [particleQuality, setParticleQuality] = useState('ultra');
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<'about' | 'license' | 'privacy' | 'terms' | 'third-party' | 'open-source'>('about');

  if (!isOpen) return null;

  const handleSettingChange = (key: keyof AudioSettings, value: any) => {
    const updated = { ...audioSettings, [key]: value };
    setAudioSettings(updated);
    soundManager.updateSettings(updated);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-slate-950/90 border border-slate-700/80 rounded-3xl w-full max-w-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-400/20 shadow-inner">
              <Settings className="w-7 h-7 text-cyan-400 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white tracking-wide">Control Settings</h2>
              <p className="text-xs text-slate-400 font-medium mt-0.5">AtherionHQ: City Builder • ANM Digital Labs</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition-all active:scale-95"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Sidebar + Content layout */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden text-slate-200 text-xs">
          
          {/* Navigation Sidebar */}
          <div className="w-full md:w-56 bg-slate-900/50 p-4 border-r border-slate-800/80 space-y-2 shrink-0">
            <button
              onClick={() => setActiveTab('graphics')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'graphics' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Graphics & FX</span>
            </button>

            <button
              onClick={() => setActiveTab('audio')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'audio' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>Audio & Sound</span>
            </button>

            <button
              onClick={() => setActiveTab('account')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'account' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Account & Sync</span>
            </button>

            <button
              onClick={() => setActiveTab('support')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all ${
                activeTab === 'support' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Support & Legal</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {activeTab === 'graphics' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-white mb-3">Rendering & Lighting Quality</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {['low', 'medium', 'high'].map(q => (
                      <button
                        key={q}
                        onClick={() => setShadows(q)}
                        className={`py-3 rounded-xl font-bold uppercase tracking-wider border transition-all ${
                          shadows === q ? 'bg-cyan-600 text-white border-cyan-400 shadow-lg' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {q} Shadows
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white mb-3">Weather Particles & Shaders</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {['standard', 'ultra'].map(p => (
                      <button
                        key={p}
                        onClick={() => setParticleQuality(p)}
                        className={`py-3 rounded-xl font-bold uppercase tracking-wider border transition-all ${
                          particleQuality === p ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {p} FX
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'audio' && (
              <div className="space-y-4">
                {/* Mute All Controls */}
                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white text-sm">Mute All Sounds</div>
                    <div className="text-slate-400 text-xs mt-0.5">Silence all music and sound effects</div>
                  </div>
                  <button
                    onClick={() => handleSettingChange('muteAll', !audioSettings.muteAll)}
                    className={`w-12 h-7 rounded-full transition-colors p-1 relative ${audioSettings.muteAll ? 'bg-red-500' : 'bg-slate-700'}`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${audioSettings.muteAll ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* Master Volume */}
                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-white text-sm">Master Volume</div>
                      <div className="text-slate-400 text-xs mt-0.5">Overall audio volume</div>
                    </div>
                    <span className="text-cyan-400 font-mono font-bold text-sm">{audioSettings.muteAll ? 'MUTED' : `${audioSettings.masterVolume}%`}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={audioSettings.masterVolume}
                    disabled={audioSettings.muteAll}
                    onChange={(e) => handleSettingChange('masterVolume', parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 disabled:opacity-40"
                  />
                </div>

                {/* Music Volume & Mute */}
                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-white text-sm">Ambient Music Volume</div>
                      <div className="text-slate-400 text-xs mt-0.5">Soundtrack volume</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleSettingChange('muteMusic', !audioSettings.muteMusic)}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded border uppercase tracking-wider transition-all ${
                          audioSettings.muteMusic ? 'bg-red-500/20 text-red-400 border-red-500/40' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                        }`}
                      >
                        {audioSettings.muteMusic ? 'Muted' : 'Mute'}
                      </button>
                      <span className="text-cyan-400 font-mono font-bold text-sm">
                        {audioSettings.muteAll || audioSettings.muteMusic ? 'MUTED' : `${audioSettings.musicVolume}%`}
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={audioSettings.musicVolume}
                    disabled={audioSettings.muteAll || audioSettings.muteMusic}
                    onChange={(e) => handleSettingChange('musicVolume', parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 disabled:opacity-40"
                  />
                </div>

                {/* Sound Effects Volume */}
                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-white text-sm">Sound Effects (SFX) Volume</div>
                      <div className="text-slate-400 text-xs mt-0.5">Construction, UI clicks, weather</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleSettingChange('sfxEnabled', !audioSettings.sfxEnabled)}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded border uppercase tracking-wider transition-all ${
                          !audioSettings.sfxEnabled ? 'bg-red-500/20 text-red-400 border-red-500/40' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                        }`}
                      >
                        {!audioSettings.sfxEnabled ? 'Muted' : 'Mute'}
                      </button>
                      <span className="text-cyan-400 font-mono font-bold text-sm">
                        {audioSettings.muteAll || !audioSettings.sfxEnabled ? 'MUTED' : `${audioSettings.effectsVolume}%`}
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={audioSettings.effectsVolume}
                    disabled={audioSettings.muteAll || !audioSettings.sfxEnabled}
                    onChange={(e) => handleSettingChange('effectsVolume', parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 disabled:opacity-40"
                  />
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="space-y-4">
                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 space-y-2">
                  <div className="font-bold text-white text-sm">Cloud Save & Cross-Device Synchronization</div>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Your city save state automatically synchronizes across Web, Android, and Tablets via ANM Digital Labs Cloud Services.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'support' && (
              <div className="space-y-4">
                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 space-y-3">
                  <div className="font-bold text-white text-sm">Legal & Compliance Hub</div>
                  <p className="text-slate-400 text-xs">Access application licensing, privacy guarantees, terms of service, and software notices.</p>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      onClick={() => { setLegalTab('about'); setLegalModalOpen(true); }}
                      className="p-3 bg-slate-950/80 hover:bg-slate-800/80 border border-slate-700/60 rounded-xl flex items-center space-x-2 text-left transition-all active:scale-95"
                    >
                      <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
                      <div>
                        <div className="font-bold text-white text-xs">About Game</div>
                        <div className="text-[10px] text-slate-400">v1.0.0 • Build info</div>
                      </div>
                    </button>

                    <button
                      onClick={() => { setLegalTab('license'); setLegalModalOpen(true); }}
                      className="p-3 bg-slate-950/80 hover:bg-slate-800/80 border border-slate-700/60 rounded-xl flex items-center space-x-2 text-left transition-all active:scale-95"
                    >
                      <Award className="w-4 h-4 text-amber-400 shrink-0" />
                      <div>
                        <div className="font-bold text-white text-xs">Proprietary License</div>
                        <div className="text-[10px] text-slate-400">Copyright & Terms</div>
                      </div>
                    </button>

                    <button
                      onClick={() => { setLegalTab('privacy'); setLegalModalOpen(true); }}
                      className="p-3 bg-slate-950/80 hover:bg-slate-800/80 border border-slate-700/60 rounded-xl flex items-center space-x-2 text-left transition-all active:scale-95"
                    >
                      <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-bold text-white text-xs">Privacy Policy</div>
                        <div className="text-[10px] text-slate-400">Data & Firebase</div>
                      </div>
                    </button>

                    <button
                      onClick={() => { setLegalTab('third-party'); setLegalModalOpen(true); }}
                      className="p-3 bg-slate-950/80 hover:bg-slate-800/80 border border-slate-700/60 rounded-xl flex items-center space-x-2 text-left transition-all active:scale-95"
                    >
                      <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                      <div>
                        <div className="font-bold text-white text-xs">Software Licenses</div>
                        <div className="text-[10px] text-slate-400">Third-party notices</div>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 space-y-2">
                  <div className="font-bold text-white text-sm">Official Publisher Contact</div>
                  <div className="text-slate-300 space-y-1 text-xs">
                    <div>Company: <span className="font-semibold text-white">ANM Digital Labs</span></div>
                    <div>Copyright Owner: <span className="font-semibold text-white">Yoga Products Top Limited</span></div>
                    <div>Website: <a href="https://autherion.xyz" target="_blank" rel="noreferrer" className="text-cyan-400 font-mono hover:underline">https://autherion.xyz</a></div>
                    <div>Support Email: <a href="mailto:info@yogaproductstop.com" className="font-mono text-cyan-300 hover:underline">info@yogaproductstop.com</a></div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

      <LegalCenterModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        initialTab={legalTab}
      />
    </div>
  );
};
