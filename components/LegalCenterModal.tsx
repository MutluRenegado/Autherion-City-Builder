/**
 * Copyright (c) 2026 Yoga Products Top Limited.
 * All Rights Reserved.
 */

import React, { useState } from 'react';
import { Shield, FileText, Info, Lock, Award, Code, ExternalLink, X, ChevronRight, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface LegalCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'about' | 'license' | 'privacy' | 'terms' | 'third-party' | 'open-source';
}

interface ThirdPartyDep {
  name: string;
  version: string;
  license: string;
  url: string;
}

const THIRD_PARTY_DEPS: ThirdPartyDep[] = [
  { name: 'React', version: '^19.2.0', license: 'MIT', url: 'https://react.dev' },
  { name: 'Three.js', version: '^0.173.0', license: 'MIT', url: 'https://threejs.org' },
  { name: '@react-three/fiber', version: '^9.0.0', license: 'MIT', url: 'https://docs.pmnd.rs/react-three-fiber' },
  { name: '@react-three/drei', version: '^10.0.0', license: 'MIT', url: 'https://github.com/pmndrs/drei' },
  { name: 'Firebase SDK', version: '^12.15.0', license: 'Apache-2.0', url: 'https://firebase.google.com' },
  { name: 'Capacitor Core & Android', version: '^7.0.0', license: 'MIT', url: 'https://capacitorjs.com' },
  { name: 'Google GenAI SDK', version: '^1.25.0', license: 'Apache-2.0', url: 'https://ai.google.dev' },
  { name: 'Lucide React', version: '^1.21.0', license: 'ISC', url: 'https://lucide.dev' },
  { name: 'Recharts', version: '^3.9.0', license: 'MIT', url: 'https://recharts.org' },
  { name: 'Vite Build Tool', version: '^6.2.0', license: 'MIT', url: 'https://vitejs.dev' },
  { name: 'TypeScript Compiler', version: '~5.8.2', license: 'Apache-2.0', url: 'https://www.typescriptlang.org' }
];

export const LegalCenterModal: React.FC<LegalCenterModalProps> = ({ isOpen, onClose, initialTab = 'about' }) => {
  const [activeTab, setActiveTab] = useState<'about' | 'license' | 'privacy' | 'terms' | 'third-party' | 'open-source'>(initialTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-slate-950/95 border border-slate-700/80 rounded-3xl w-full max-w-4xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 p-5 sm:p-6 flex justify-between items-center border-b border-slate-800/80">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-400/30 shadow-inner">
              <Shield className="w-7 h-7 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide">Legal & Information Center</h2>
              <p className="text-xs text-slate-400 font-medium mt-0.5">AtherionHQ: City Builder • Governance & Compliance</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition-all active:scale-95"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body: Sidebar + Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden text-slate-200 text-xs">
          
          {/* Navigation Sidebar */}
          <div className="w-full md:w-64 bg-slate-900/60 p-3 sm:p-4 border-r border-slate-800/80 space-y-1.5 shrink-0 overflow-x-auto md:overflow-y-auto flex md:flex-col">
            <button
              onClick={() => setActiveTab('about')}
              className={`flex-1 md:flex-none flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'about' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Info className="w-4 h-4 shrink-0" />
              <span className="truncate">About Application</span>
            </button>

            <button
              onClick={() => setActiveTab('license')}
              className={`flex-1 md:flex-none flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'license' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Award className="w-4 h-4 shrink-0" />
              <span className="truncate">Proprietary License</span>
            </button>

            <button
              onClick={() => setActiveTab('privacy')}
              className={`flex-1 md:flex-none flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'privacy' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Lock className="w-4 h-4 shrink-0" />
              <span className="truncate">Privacy Policy</span>
            </button>

            <button
              onClick={() => setActiveTab('terms')}
              className={`flex-1 md:flex-none flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'terms' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span className="truncate">Terms of Service</span>
            </button>

            <button
              onClick={() => setActiveTab('third-party')}
              className={`flex-1 md:flex-none flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'third-party' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Code className="w-4 h-4 shrink-0" />
              <span className="truncate">Third-Party Software</span>
            </button>

            <button
              onClick={() => setActiveTab('open-source')}
              className={`flex-1 md:flex-none flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'open-source' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span className="truncate">Open Source Notices</span>
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-5 sm:p-7 overflow-y-auto space-y-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              {/* TAB 1: ABOUT */}
              {activeTab === 'about' && (
                <div className="space-y-5">
                  <div className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 p-6 rounded-2xl border border-slate-800/80 space-y-4 shadow-inner">
                    <div className="flex items-center gap-4">
                      <BrandLogo className="w-16 h-16 shrink-0" />
                      <div>
                        <h3 className="text-2xl font-black text-white tracking-tight">AtherionHQ: City Builder</h3>
                        <p className="text-cyan-400 font-semibold text-xs mt-1">Isometric Regional Simulation Platform</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800/60 text-xs">
                      <div>
                        <span className="text-slate-400 block font-medium">Version</span>
                        <span className="font-mono text-white font-bold text-sm">1.0.0</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Build Number</span>
                        <span className="font-mono text-indigo-300 font-bold text-sm">1.0.0-rc1</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Developer</span>
                        <span className="text-white font-bold">ANM Digital Labs</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Copyright Owner</span>
                        <span className="text-white font-bold">Yoga Products Top Limited</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Render Engine</span>
                        <span className="font-mono text-slate-300">Three.js r173 / React 19</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Cloud Services</span>
                        <span className="font-mono text-slate-300">Firebase Cloud Firestore</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60 flex flex-wrap gap-4 text-xs">
                      <a href="https://autherion.xyz" target="_blank" rel="noreferrer" className="flex items-center space-x-1.5 text-cyan-400 hover:text-cyan-300 font-bold hover:underline">
                        <span>Website: https://autherion.xyz</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-slate-600">|</span>
                      <a href="mailto:info@yogaproductstop.com" className="flex items-center space-x-1.5 text-cyan-400 hover:text-cyan-300 font-bold hover:underline">
                        <span>Support: info@yogaproductstop.com</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PROPRIETARY LICENSE */}
              {activeTab === 'license' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800/80 space-y-4 font-sans leading-relaxed text-slate-300">
                    <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                      <Award className="w-5 h-5" />
                      <span>Proprietary Software License</span>
                    </div>
                    <p className="font-semibold text-white">
                      Copyright © 2026 Yoga Products Top Limited. All Rights Reserved.
                    </p>
                    <p>
                      AtherionHQ: City Builder and all associated software, graphics, artwork, music, game assets, source code, documentation, and intellectual property are proprietary and confidential.
                    </p>
                    <p>
                      Unauthorized copying, modification, reverse engineering, decompilation, distribution, or commercial use is strictly prohibited without prior written permission from Yoga Products Top Limited.
                    </p>
                    <p className="text-xs text-slate-400 italic">
                      This application is provided for authorized end-user simulation and gaming entertainment only.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 3: PRIVACY POLICY */}
              {activeTab === 'privacy' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800/80 space-y-4 leading-relaxed text-slate-300">
                    <h3 className="text-base font-bold text-white flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-cyan-400" />
                      <span>In-App Privacy Statement</span>
                    </h3>
                    <div className="space-y-3 text-xs">
                      <p>
                        ANM Digital Labs and Yoga Products Top Limited respect your privacy. This policy outlines our data practices:
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-slate-300">
                        <li><strong className="text-white">Account Information:</strong> Anonymous authentication IDs or optional email profiles used for cloud progression saves.</li>
                        <li><strong className="text-white">Cloud Saves & Firebase:</strong> City layouts, stats, and trade telemetry stored securely on Google Firebase Cloud Firestore.</li>
                        <li><strong className="text-white">Analytics & Performance:</strong> Aggregated, non-personally identifiable game telemetry to improve game balance.</li>
                        <li><strong className="text-white">Advertising (AdMob):</strong> Non-personalized or personalized context ads delivered via Google Mobile Ads SDK on supported platforms.</li>
                        <li><strong className="text-white">Crash Reports:</strong> Automated diagnostic logs collected to resolve stability issues promptly.</li>
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-slate-800 flex justify-end">
                      <a 
                        href="https://autherion.xyz/privacy" 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl flex items-center space-x-2 transition-all shadow-md active:scale-95"
                      >
                        <span>Open Full Privacy Policy</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: TERMS OF SERVICE */}
              {activeTab === 'terms' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800/80 space-y-4 leading-relaxed text-slate-300">
                    <h3 className="text-base font-bold text-white flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-indigo-400" />
                      <span>Terms of Service Summary</span>
                    </h3>
                    <div className="space-y-3 text-xs">
                      <p>By downloading or accessing AtherionHQ: City Builder, you agree to these terms:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                          <strong className="text-white block mb-1">1. Acceptable Use</strong>
                          Fair play only. Exploiting bugs, cheating, or automated bots in multiplayer trade exchanges is strictly prohibited.
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                          <strong className="text-white block mb-1">2. Virtual Items</strong>
                          In-game credits and digital assets have no real-world cash value and are non-transferable outside official mechanics.
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                          <strong className="text-white block mb-1">3. Updates & Liability</strong>
                          We continuously update mechanics for balance. The game is provided "AS IS" without guarantees of uninterrupted service.
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                          <strong className="text-white block mb-1">4. Governing Law</strong>
                          Governed by applicable international commercial and intellectual property laws under Yoga Products Top Limited.
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-800 flex justify-end">
                      <a 
                        href="https://autherion.xyz/terms" 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center space-x-2 transition-all shadow-md active:scale-95"
                      >
                        <span>View Complete Terms on Website</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: THIRD-PARTY SOFTWARE */}
              {activeTab === 'third-party' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800/80 space-y-3">
                    <div>
                      <h3 className="text-sm font-bold text-white">Third-Party Production Dependencies</h3>
                      <p className="text-xs text-slate-400">AtherionHQ: City Builder utilizes open source and open access software components.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[350px] overflow-y-auto pr-1">
                      {THIRD_PARTY_DEPS.map(dep => (
                        <div key={dep.name} className="bg-slate-950/70 p-3 rounded-xl border border-slate-800/60 flex justify-between items-center">
                          <div>
                            <div className="font-bold text-white">{dep.name}</div>
                            <div className="text-[11px] text-slate-400 font-mono">{dep.version}</div>
                          </div>
                          <div className="text-right">
                            <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded-md text-[10px] font-bold border border-cyan-500/20">
                              {dep.license}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: OPEN SOURCE NOTICES */}
              {activeTab === 'open-source' && (
                <div className="space-y-4">
                  <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800/80 space-y-3 leading-relaxed text-slate-300">
                    <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-emerald-400" />
                      <span>Open Source Copyright & Acknowledgments</span>
                    </h3>
                    <p className="text-xs">
                      We extend our gratitude to the open-source creators and organizations (React Team, Three.js contributors, Google Firebase, Capacitor Community) whose libraries empower our isometric simulation engine.
                    </p>
                    <div className="p-3 bg-slate-950/80 rounded-xl font-mono text-[11px] text-slate-400 border border-slate-800/60 max-h-[220px] overflow-y-auto space-y-2">
                      <p>Permission is hereby granted, free of charge, to any person obtaining a copy of MIT-licensed software components to deal in the Software without restriction, subject to maintaining original copyright notices.</p>
                      <p>Licensed under the Apache License, Version 2.0; you may not use Apache-licensed files except in compliance with the License. You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Notice */}
            <div className="pt-4 border-t border-slate-800/80 text-center text-slate-500 text-[11px]">
              © 2026 Yoga Products Top Limited • All Rights Reserved.
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
