import React, { useState, useEffect } from 'react';
type AnalyticsEvent = any;
type CrashEvent = any;
import { monetizationService } from '../services/monetization/MonetizationService';
import { cloudStorageService } from '../services/cloud/CloudStorageService';
import { appConfigService } from '../services/core/AppConfigService';
import { Terminal, Shield, Award, Sparkles, AlertOctagon, RefreshCw, Send, Trash2, X, Sliders, Activity, Landmark, Bell } from 'lucide-react';

interface DevDashboardProps {
  onClose: () => void;
  // Trigger general re-renders in the parent app
  onStateChangeTrigger: () => void;
}

const notificationService = { getState: () => ({ notifications: [] }), getNotificationsEnabled: () => false, setNotificationsEnabled: () => {}, getReceivedLogs: () => [], requestPermission: () => {}, pushDailyRewardReady: () => {}, pushConstructionComplete: () => {}, pushSeasonEventAlert: () => {}, pushSpecialPromotion: () => {}, pushInactiveReminder: () => {} } as any;
const economyService = { getState: () => ({ money: 0, level: 1, coins: 0, xp: 0, dailyStreak: 0 }), removeCoins: () => true, addCoins: () => true, setState: () => {}, claimDailyReward: () => {}, resetAllProgress: () => {} } as any;
const commerceService = { getState: () => ({ shops: [], gems: 0 }), addGems: () => {} } as any;
const billingService = { getState: () => ({ isPremium: false, products: [] }), setProvider: () => {}, getActiveProviderName: () => 'mock', buyProduct: () => Promise.resolve(true) } as any;
const firebaseService = { getState: () => ({ connected: false }), getFirebaseEnabled: () => false, setFirebaseEnabled: () => {}, getCurrentUser: () => null, signInAnonymously: () => Promise.resolve() } as any;
const cloudService = { getState: () => ({ synced: false }), getSyncStats: () => ({ syncCount: 0, lastSyncTime: 0 }), loadCityFromCloud: () => Promise.resolve(null) } as any;
const adService = { getState: () => ({ rewardedReady: false }), getAdsEnabled: () => false, setAdsEnabled: () => {}, setProvider: () => {}, getActiveProviderName: () => 'mock', isAdAvailable: () => true, getStats: () => ({ watchedCount: 0 }) } as any;
const configService = { getState: () => ({ maintenanceMode: false }), getAll: () => ({ seasonEvent: {name: 'Winter'}, specialPromotions: {discountPct: 50}, rewardAmounts: {coinsAd: 500, coinsDaily: 500}, buildingPrices: {Commercial: 500} }), updateConfigValue: () => {}, resetToDefaults: () => {} } as any;
const analyticsService = { getGAEnabled: () => false, getCrashlyticsEnabled: () => false, getEventHistory: () => [], getCrashHistory: () => [], setGAEnabled: () => {}, setCrashlyticsEnabled: () => {}, trackEvent: () => {}, logCrash: () => {}, clearHistory: () => {} } as any;
const PRODUCT_CATALOG = [{ id: 'b1', name: 'Starter', priceUSD: 0.99, rewards: { coins: 1000 } }] as any;
type NotificationPayload = any;
type RemoteConfigValues = any;

export const DevDashboard: React.FC<DevDashboardProps> = ({ onClose, onStateChangeTrigger }) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'player' | 'monetization' | 'firebase' | 'config' | 'toggles'>('analytics');
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [crashes, setCrashes] = useState<CrashEvent[]>([]);
  const [notifLogs, setNotifLogs] = useState<NotificationPayload[]>([]);
  const [ecoState, setEcoState] = useState(economyService.getState());
  const [comState, setComState] = useState(commerceService.getState());
  const [rcValues, setRcValues] = useState<RemoteConfigValues>(configService.getAll());
  
  // Custom award states
  const [awardCoins, setAwardCoins] = useState(1000);
  const [awardGems, setAwardGems] = useState(100);
  const [testLogMsg, setTestLogMsg] = useState('Simulation warning: out of bounds check');

  // Multi-toggle states from Services
  const [servGA, setServGA] = useState(analyticsService.getGAEnabled());
  const [servCrashlytics, setServCrashlytics] = useState(analyticsService.getCrashlyticsEnabled());
  const [servAds, setServAds] = useState(adService.getAdsEnabled());
  const [servNotif, setServNotif] = useState(notificationService.getNotificationsEnabled());
  const [servFirebase, setServFirebase] = useState(firebaseService.getFirebaseEnabled());

  useEffect(() => {
    // Poll logs occasionally while open
    const interval = setInterval(() => {
      setEvents([...analyticsService.getEventHistory()]);
      setCrashes([...analyticsService.getCrashHistory()]);
      setNotifLogs([...notificationService.getReceivedLogs()]);
      setEcoState(economyService.getState());
      setComState(commerceService.getState());
    }, 1000);

    setEvents([...analyticsService.getEventHistory()]);
    setCrashes([...analyticsService.getCrashHistory()]);
    setNotifLogs([...notificationService.getReceivedLogs()]);

    return () => clearInterval(interval);
  }, []);

  const handleServiceToggle = (service: string, val: boolean) => {
    switch (service) {
      case 'ga':
        analyticsService.setGAEnabled(val);
        setServGA(val);
        break;
      case 'crashlytics':
        analyticsService.setCrashlyticsEnabled(val);
        setServCrashlytics(val);
        break;
      case 'ads':
        adService.setAdsEnabled(val);
        setServAds(val);
        break;
      case 'notif':
        notificationService.setNotificationsEnabled(val);
        setServNotif(val);
        break;
      case 'firebase':
        firebaseService.setFirebaseEnabled(val);
        setServFirebase(val);
        break;
    }
    analyticsService.trackEvent('dev_setting_changed', { service, value: val });
  };

  const handleTriggerCrash = (type: CrashEvent['type']) => {
    analyticsService.logCrash(type, testLogMsg, "at DevDashboard.handleTriggerCrash (DevDashboard.tsx:69:21)");
    setCrashes([...analyticsService.getCrashHistory()]);
  };

  const handleAwardCoins = () => {
    economyService.addCoins(awardCoins, 'dev_console');
    setEcoState(economyService.getState());
    onStateChangeTrigger();
  };

  const handleAwardGems = () => {
    commerceService.addGems(awardGems, 'dev_console');
    setComState(commerceService.getState());
    onStateChangeTrigger();
  };

  const handleAdProviderChange = (prov: 'mock' | 'admob' | 'unity' | 'applovin') => {
    adService.setProvider(prov);
  };

  const handleBillingProviderChange = (prov: 'stripe' | 'googleplay' | 'storekit') => {
    billingService.setProvider(prov);
  };

  const handlePushNotif = (notifType: string) => {
    switch (notifType) {
      case 'daily':
        notificationService.pushDailyRewardReady();
        break;
      case 'build':
        notificationService.pushConstructionComplete("Industrial Facility");
        break;
      case 'season':
        notificationService.pushSeasonEventAlert(rcValues.seasonEvent.name);
        break;
      case 'promo':
        notificationService.pushSpecialPromotion("Starter Bundle", rcValues.specialPromotions.discountPct);
        break;
      case 'inactive':
        notificationService.pushInactiveReminder();
        break;
    }
  };

  const handleUpdateRcValue = (field: string, subField: string, val: any) => {
    const updated = { ...rcValues };
    if (subField) {
      (updated as any)[field] = {
        ...(updated as any)[field],
        [subField]: val
      };
    } else {
      (updated as any)[field] = val;
    }
    setRcValues(updated);
    configService.updateConfigValue(field as any, (updated as any)[field]);
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md pointer-events-auto overflow-hidden">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh] md:max-h-[85vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-indigo-600/20 border border-indigo-500/30 rounded-lg text-indigo-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-black text-slate-100 tracking-tight flex items-center gap-2">
                SkyMetropolis Developer Control Suite
              </h1>
              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-0.5">Hidden diagnostics & systems simulator</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-slate-700/80 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sidebar/Tab layout */}
        <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
          {/* Tabs Sidebar */}
          <div className="w-full md:w-56 bg-slate-950/40 border-r border-slate-800/80 p-3 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible no-scrollbar">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap md:w-full ${
                activeTab === 'analytics' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Activity className="w-4 h-4" />
              Analytics & Crashes
            </button>
            <button
              onClick={() => setActiveTab('player')}
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap md:w-full ${
                activeTab === 'player' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Award className="w-4 h-4" />
              Player Economy
            </button>
            <button
              onClick={() => setActiveTab('monetization')}
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap md:w-full ${
                activeTab === 'monetization' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Landmark className="w-4 h-4" />
              Ads & Billing (IAP)
            </button>
            <button
              onClick={() => setActiveTab('firebase')}
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap md:w-full ${
                activeTab === 'firebase' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Shield className="w-4 h-4" />
              Firebase Cloud Save
            </button>
            <button
              onClick={() => setActiveTab('config')}
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap md:w-full ${
                activeTab === 'config' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Sliders className="w-4 h-4" />
              Config & Push
            </button>
            <button
              onClick={() => setActiveTab('toggles')}
              className={`flex items-center gap-2.5 px-3 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap md:w-full ${
                activeTab === 'toggles' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Sliders className="w-4 h-4" />
              Feature Toggle Switch
            </button>
          </div>

          {/* Active Tab Panel */}
          <div className="flex-1 p-6 overflow-y-auto no-scrollbar bg-slate-900/40">
            
            {/* ANALYTICS & CRASHES */}
            {activeTab === 'analytics' && (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Analytics Events stream (GA4 Feed)</h3>
                    <p className="text-[10px] text-slate-400 font-mono">Real-time actions being piped through AnalyticsService</p>
                  </div>
                  <button 
                    onClick={() => { analyticsService.clearHistory(); setEvents([]); }}
                    className="px-2.5 py-1 text-[10px] uppercase font-bold text-red-400 border border-red-900/30 bg-red-950/20 hover:bg-red-950/40 rounded-lg cursor-pointer"
                  >
                    Clear Stream
                  </button>
                </div>

                <div className="h-44 overflow-y-auto border border-slate-800 bg-slate-950/90 rounded-xl p-3 font-mono text-[10px] flex flex-col gap-1.5 no-scrollbar">
                  {events.length === 0 ? (
                    <div className="text-slate-600 text-center py-8 italic">No events captured yet. Trigger actions in-game to inspect feed.</div>
                  ) : (
                    events.map((e, index) => (
                      <div key={e.id || index} className="flex gap-2 text-slate-300 border-b border-slate-900 pb-1">
                        <span className="text-indigo-400">[{new Date(e.timestamp).toLocaleTimeString()}]</span>
                        <span className="text-emerald-400 font-bold">{e.name}</span>
                        {e.params && (
                          <span className="text-slate-500 truncate max-w-lg">
                            {JSON.stringify(e.params)}
                          </span>
                        )}
                      </div>
                    ))
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Crashlytics Exceptions Board</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Simulate and review handled system crash dumps</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <button onClick={() => handleTriggerCrash('fatal')} className="px-3 py-1.5 bg-red-950/30 hover:bg-red-950/50 border border-red-900/30 rounded-lg text-red-400 text-[10px] font-bold cursor-pointer">
                    💥 Fatal Crash
                  </button>
                  <button onClick={() => handleTriggerCrash('non-fatal')} className="px-3 py-1.5 bg-orange-950/30 hover:bg-orange-950/50 border border-orange-900/30 rounded-lg text-orange-400 text-[10px] font-bold cursor-pointer">
                    ⚠️ Non-Fatal Error
                  </button>
                  <button onClick={() => handleTriggerCrash('network')} className="px-3 py-1.5 bg-sky-950/30 hover:bg-sky-950/50 border border-sky-900/30 rounded-lg text-sky-400 text-[10px] font-bold cursor-pointer">
                    🌐 Network Failure
                  </button>
                  <button onClick={() => handleTriggerCrash('rendering')} className="px-3 py-1.5 bg-emerald-950/30 hover:bg-emerald-950/50 border border-emerald-900/30 rounded-lg text-emerald-400 text-[10px] font-bold cursor-pointer">
                    🎨 Rendering Fault
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={testLogMsg}
                    onChange={e => setTestLogMsg(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 font-mono outline-none"
                    placeholder="Custom exception text message..."
                  />
                </div>

                <div className="h-28 overflow-y-auto border border-slate-800 bg-slate-950/90 rounded-xl p-3 font-mono text-[10px] flex flex-col gap-1.5 no-scrollbar">
                  {crashes.length === 0 ? (
                    <div className="text-slate-600 text-center py-4 italic">Clean slate. No crashlytics exceptions logged.</div>
                  ) : (
                    crashes.map((c, index) => (
                      <div key={c.id || index} className="flex flex-col text-red-300 border-b border-slate-900 pb-1">
                        <div className="flex gap-2">
                          <span className="text-red-500 font-black">[{c.type.toUpperCase()}]</span>
                          <span>{c.message}</span>
                        </div>
                        {c.stack && <span className="text-[8px] text-slate-500">{c.stack}</span>}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* PLAYER ECONOMY */}
            {activeTab === 'player' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Player Wallet & Progress</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Audit and mutate values in EconomyService in real-time</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-950/40 border border-slate-800 p-3.5 rounded-xl flex flex-col">
                    <span className="text-[8px] uppercase font-bold tracking-widest text-slate-400">Coins Balance</span>
                    <span className="text-base font-mono font-black text-green-400 mt-1">
                      ${ecoState.coins.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-slate-950/40 border border-slate-800 p-3.5 rounded-xl flex flex-col">
                    <span className="text-[8px] uppercase font-bold tracking-widest text-slate-400">Gems Balance</span>
                    <span className="text-base font-mono font-black text-purple-300 mt-1">
                      💎 {comState.gems}
                    </span>
                  </div>

                  <div className="bg-slate-950/40 border border-slate-800 p-3.5 rounded-xl flex flex-col">
                    <span className="text-[8px] uppercase font-bold tracking-widest text-slate-400">Mayor level (XP)</span>
                    <span className="text-base font-mono font-black text-blue-400 mt-1">
                      Lv. {ecoState.level} ({ecoState.xp} XP)
                    </span>
                  </div>

                  <div className="bg-slate-950/40 border border-slate-800 p-3.5 rounded-xl flex flex-col">
                    <span className="text-[8px] uppercase font-bold tracking-widest text-slate-400">Daily Streak</span>
                    <span className="text-base font-mono font-black text-amber-400 mt-1">
                      🔥 {ecoState.dailyStreak} days
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Coins granter */}
                  <div className="bg-slate-950/30 border border-slate-800/80 p-4 rounded-xl flex flex-col gap-3">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Award Cash (Coins)</span>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={awardCoins}
                        onChange={e => setAwardCoins(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-28 bg-slate-950 border border-slate-850 rounded-lg px-2.5 py-1 text-xs text-slate-200 font-mono outline-none"
                      />
                      <button 
                        onClick={handleAwardCoins}
                        className="flex-1 bg-green-600 hover:bg-green-500 text-white text-xs font-bold rounded-lg px-3 py-1 cursor-pointer transition-colors"
                      >
                        Grant Coins
                      </button>
                    </div>
                  </div>

                  {/* Gems granter */}
                  <div className="bg-slate-950/30 border border-slate-800/80 p-4 rounded-xl flex flex-col gap-3">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Award Gems</span>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={awardGems}
                        onChange={e => setAwardGems(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-28 bg-slate-950 border border-slate-850 rounded-lg px-2.5 py-1 text-xs text-slate-200 font-mono outline-none"
                      />
                      <button 
                        onClick={handleAwardGems}
                        className="flex-1 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg px-3 py-1 cursor-pointer transition-colors"
                      >
                        Grant Gems
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      economyService.setState({ xp: ecoState.xp + 500 });
                      setEcoState(economyService.getState());
                      onStateChangeTrigger();
                    }}
                    className="flex-1 bg-blue-600/30 border border-blue-900/30 hover:bg-blue-600/40 text-blue-300 py-2 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    +500 XP Grant
                  </button>
                  <button 
                    onClick={() => {
                      economyService.claimDailyReward();
                      setEcoState(economyService.getState());
                      onStateChangeTrigger();
                    }}
                    className="flex-1 bg-amber-600/30 border border-amber-900/30 hover:bg-amber-600/40 text-amber-300 py-2 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Force Daily Claim
                  </button>
                  <button 
                    onClick={() => {
                      analyticsService.trackEvent('building_upgraded', { building_type: 'Residential', level: 2 });
                      alert("🏢 Simulated Building Upgrade!\nEvent 'building_upgraded' tracked successfully.");
                    }}
                    className="flex-1 bg-violet-600/30 border border-violet-900/30 hover:bg-violet-600/40 text-violet-300 py-2 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Simulate Building Upgrade
                  </button>
                  <button 
                    onClick={() => {
                      economyService.resetAllProgress();
                      setEcoState(economyService.getState());
                      onStateChangeTrigger();
                    }}
                    className="flex-1 bg-red-600/30 border border-red-900/30 hover:bg-red-600/40 text-red-300 py-2 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Wipe Economy State
                  </button>
                </div>
              </div>
            )}

            {/* ADVERTISING & BILLING */}
            {activeTab === 'monetization' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Ad Mediation Core</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Hot-swap advertising SDK providers at runtime via Dependency Injection</p>
                </div>

                <div className="bg-slate-950/30 border border-slate-800 p-4 rounded-xl flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Active Mediation Engine</span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {[
                      { key: 'mock', name: 'Mock Ads SDK' },
                      { key: 'admob', name: 'Google AdMob' },
                      { key: 'unity', name: 'Unity Ads' },
                      { key: 'applovin', name: 'AppLovin MAX' }
                    ].map(prov => (
                      <button
                        key={prov.key}
                        onClick={() => handleAdProviderChange(prov.key as any)}
                        className={`px-3 py-2 text-[10px] font-bold border rounded-lg cursor-pointer ${
                          adService.getActiveProviderName() === prov.name 
                            ? 'bg-emerald-600 border-emerald-500 text-white shadow-md' 
                            : 'border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400'
                        }`}
                      >
                        {prov.name}
                      </button>
                    ))}
                  </div>

                  <div className="text-[10px] font-bold text-slate-400 mt-2 flex justify-between">
                    <span>Rewarded Ad state: {adService.isAdAvailable() ? '🟢 READY' : '🔴 BLOCKED'}</span>
                    <span>Total Ads Watched this Session: {adService.getStats().watchedCount}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Billing Engines (Purchases Catalog)</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Verify Stripe Web checkout and native mobile App Store / Play Store API adapters</p>
                </div>

                <div className="bg-slate-950/30 border border-slate-800 p-4 rounded-xl flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Active Store Adapter</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: 'stripe', name: 'Stripe Web Payments' },
                      { key: 'googleplay', name: 'Google Play Billing' },
                      { key: 'storekit', name: 'Apple StoreKit' }
                    ].map(prov => (
                      <button
                        key={prov.key}
                        onClick={() => handleBillingProviderChange(prov.key as any)}
                        className={`px-3 py-2 text-[10px] font-bold border rounded-lg cursor-pointer ${
                          billingService.getActiveProviderName() === prov.name 
                            ? 'bg-purple-600 border-purple-500 text-white shadow-md' 
                            : 'border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400'
                        }`}
                      >
                        {prov.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-950/20 border border-slate-850 rounded-xl p-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Interactive Store Simulation (Awarding Products)</span>
                  <div className="grid grid-cols-2 gap-2 mt-2 max-h-36 overflow-y-auto no-scrollbar">
                    {PRODUCT_CATALOG.map(prod => (
                      <div key={prod.id} className="flex justify-between items-center bg-slate-950/80 border border-slate-850 px-2.5 py-1.5 rounded-lg">
                        <div className="flex flex-col max-w-[70%]">
                          <span className="text-[10px] font-bold text-slate-200 truncate">{prod.name}</span>
                          <span className="text-[8px] text-slate-500">${prod.priceUSD} USD</span>
                        </div>
                        <button
                          onClick={async () => {
                            await billingService.buyProduct(prod.id);
                            setEcoState(economyService.getState());
                            onStateChangeTrigger();
                          }}
                          className="px-2 py-1 bg-slate-800 hover:bg-purple-900 hover:text-white text-[9px] font-bold border border-slate-700/60 rounded-md cursor-pointer"
                        >
                          Sim Buy
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FIREBASE AUTH & CLOUD SAVE */}
            {activeTab === 'firebase' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Firebase Cloud Core Status</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Auditing real Firestore Database document nodes</p>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-4 rounded-xl flex flex-col gap-3">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400">Firebase Core Config:</span>
                    <span className={firebaseService.getFirebaseEnabled() ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                      {firebaseService.getFirebaseEnabled() ? "🟢 REAL FIREBASE CONNECTED" : "⚠️ MOCK MODE ACTIVATED"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400">Authenticated Player UID:</span>
                    <span className="text-indigo-400 max-w-sm truncate font-black">
                      {firebaseService.getCurrentUser()?.uid || 'anonymous_guest_player_mock'}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400">Firebase Auth Provider:</span>
                    <span className="text-slate-200">Firebase Anonymous Auth</span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400">Firestore Cloud Saving:</span>
                    <span className="text-slate-200">Collection: "/users_cities"</span>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono border-t border-slate-800 pt-2.5 mt-1">
                    <span className="text-slate-400">Cloud saves synchronized this session:</span>
                    <span className="text-white font-bold">{cloudService.getSyncStats().syncCount}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400">Last Firestore document upload:</span>
                    <span className="text-white">
                      {cloudService.getSyncStats().lastSyncTime > 0 
                        ? new Date(cloudService.getSyncStats().lastSyncTime).toLocaleTimeString() 
                        : 'Never'
                      }
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={async () => {
                      analyticsService.trackEvent('manual_cloud_sync_started');
                      await firebaseService.signInAnonymously();
                      onStateChangeTrigger();
                    }}
                    className="flex-1 bg-indigo-600/30 border border-indigo-900/30 hover:bg-indigo-600/40 text-indigo-300 py-2.5 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Force Cloud Authentication
                  </button>
                  <button 
                    onClick={async () => {
                      const snap = await cloudService.loadCityFromCloud();
                      if (snap) {
                        alert("Cloud Save located successfully!\nSaved on: " + new Date(snap.savedAt).toLocaleString());
                      } else {
                        alert("No cloud saving documents found on Firestore under current UID.");
                      }
                    }}
                    className="flex-1 bg-emerald-600/30 border border-emerald-900/30 hover:bg-emerald-600/40 text-emerald-300 py-2.5 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Query Firestore Save Doc
                  </button>
                </div>
              </div>
            )}

            {/* REMOTE CONFIG & PUSH */}
            {activeTab === 'config' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Firebase Remote Config Variables</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Dynamically tweak balance parameters on-the-fly without publishing code updates</p>
                </div>

                <div className="bg-slate-950/40 border border-slate-800 p-4 rounded-xl flex flex-col gap-4">
                  {/* Reward config */}
                  <div className="flex flex-col gap-2 border-b border-slate-800 pb-3">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Ad Coins Grant</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="100"
                        max="2500"
                        step="100"
                        value={rcValues.rewardAmounts.coinsAd}
                        onChange={e => handleUpdateRcValue('rewardAmounts', 'coinsAd', parseInt(e.target.value))}
                        className="flex-1 accent-indigo-500 h-1"
                      />
                      <span className="text-xs text-slate-200 font-mono w-14 text-right">{rcValues.rewardAmounts.coinsAd} Coins</span>
                    </div>
                  </div>

                  {/* Daily Reward config */}
                  <div className="flex flex-col gap-2 border-b border-slate-800 pb-3">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Daily Reward Base Coins</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="200"
                        max="5000"
                        step="100"
                        value={rcValues.rewardAmounts.coinsDaily}
                        onChange={e => handleUpdateRcValue('rewardAmounts', 'coinsDaily', parseInt(e.target.value))}
                        className="flex-1 accent-indigo-500 h-1"
                      />
                      <span className="text-xs text-slate-200 font-mono w-14 text-right">{rcValues.rewardAmounts.coinsDaily} Coins</span>
                    </div>
                  </div>

                  {/* Building price multiplier example */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Building Base Cost: Commercial Zone</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="500"
                        max="5000"
                        step="100"
                        value={rcValues.buildingPrices.Commercial}
                        onChange={e => handleUpdateRcValue('buildingPrices', 'Commercial', parseInt(e.target.value))}
                        className="flex-1 accent-indigo-500 h-1"
                      />
                      <span className="text-xs text-slate-200 font-mono w-14 text-right">${rcValues.buildingPrices.Commercial}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        configService.resetToDefaults();
                        setRcValues(configService.getAll());
                      }}
                      className="text-[10px] uppercase font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 hover:bg-slate-850 rounded-lg cursor-pointer ml-auto"
                    >
                      Reset Config Defaults
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Firebase Cloud Messaging (Simulated Push)</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Launch downstream test notification payloads into the client application queue</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  <button onClick={() => handlePushNotif('daily')} className="flex items-center gap-2 px-3 py-2 border border-slate-850 bg-slate-950/60 hover:bg-slate-950 text-slate-300 text-[10px] font-bold rounded-lg cursor-pointer">
                    <Bell className="w-3.5 h-3.5 text-amber-400" />
                    🎁 Daily Ready Notif
                  </button>
                  <button onClick={() => handlePushNotif('build')} className="flex items-center gap-2 px-3 py-2 border border-slate-850 bg-slate-950/60 hover:bg-slate-950 text-slate-300 text-[10px] font-bold rounded-lg cursor-pointer">
                    <Bell className="w-3.5 h-3.5 text-indigo-400" />
                    🏗️ Build Done Notif
                  </button>
                  <button onClick={() => handlePushNotif('season')} className="flex items-center gap-2 px-3 py-2 border border-slate-850 bg-slate-950/60 hover:bg-slate-950 text-slate-300 text-[10px] font-bold rounded-lg cursor-pointer">
                    <Bell className="w-3.5 h-3.5 text-emerald-400" />
                    🎉 Season Event Notif
                  </button>
                  <button onClick={() => handlePushNotif('promo')} className="flex items-center gap-2 px-3 py-2 border border-slate-850 bg-slate-950/60 hover:bg-slate-950 text-slate-300 text-[10px] font-bold rounded-lg cursor-pointer">
                    <Bell className="w-3.5 h-3.5 text-purple-400" />
                    💎 Limited Discount Notif
                  </button>
                  <button onClick={() => handlePushNotif('inactive')} className="flex items-center gap-2 px-3 py-2 border border-slate-850 bg-slate-950/60 hover:bg-slate-950 text-slate-300 text-[10px] font-bold rounded-lg cursor-pointer">
                    <Bell className="w-3.5 h-3.5 text-red-400" />
                    👥 Re-engage Reminder
                  </button>
                  <button onClick={() => { notificationService.requestPermission(); }} className="flex items-center gap-2 px-3 py-2 border border-indigo-900/30 bg-indigo-950/20 hover:bg-indigo-950/40 text-indigo-300 text-[10px] font-bold rounded-lg cursor-pointer">
                    <Bell className="w-3.5 h-3.5 text-indigo-400" />
                    Prompt Push Consent
                  </button>
                </div>

                <div className="h-28 overflow-y-auto border border-slate-800 bg-slate-950/90 rounded-xl p-3 font-mono text-[10px] flex flex-col gap-1.5 no-scrollbar">
                  {notifLogs.length === 0 ? (
                    <div className="text-slate-600 text-center py-4 italic">No simulated push notifications triggered this session.</div>
                  ) : (
                    notifLogs.map((n, index) => (
                      <div key={n.id || index} className="flex gap-2 text-slate-300 border-b border-slate-900 pb-1">
                        <span className="text-indigo-400">[{new Date(n.timestamp).toLocaleTimeString()}]</span>
                        <span className="text-amber-400 font-bold">[{n.category.toUpperCase()}]</span>
                        <span className="text-slate-200 font-bold">{n.title}:</span>
                        <span className="text-slate-400">{n.body}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* FEATURE TOGGLE SWITCH (PHASE 9) */}
            {activeTab === 'toggles' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">Service Feature Flag Controls</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Disable/Enable background frameworks in real-time. Handy for isolated local diagnostics.</p>
                </div>

                <div className="bg-slate-950/30 border border-slate-800 rounded-xl p-4 flex flex-col gap-3.5">
                  {[
                    { key: 'ga', label: 'Google Analytics 4 tracking events', val: servGA },
                    { key: 'crashlytics', label: 'Firebase Crashlytics automated reporting', val: servCrashlytics },
                    { key: 'ads', label: 'Advertising Mediation (Rewarded Ads)', val: servAds },
                    { key: 'notif', label: 'Push Notifications (FCM simulation channels)', val: servNotif },
                    { key: 'firebase', label: 'Firebase core credentials and connection layer', val: servFirebase }
                  ].map(item => (
                    <div key={item.key} className="flex items-center justify-between border-b border-slate-850 pb-2.5 last:border-0 last:pb-0">
                      <span className="text-xs text-slate-200 font-medium">{item.label}</span>
                      <button
                        onClick={() => handleServiceToggle(item.key, !item.val)}
                        className={`w-14 h-6.5 rounded-full p-1 transition-all flex items-center cursor-pointer ${
                          item.val ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                        }`}
                      >
                        <div className="w-4.5 h-4.5 bg-white rounded-full shadow-md"></div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/80 text-[10px] text-slate-500 font-mono flex justify-between items-center">
          <span>SDK Sandboxing Active</span>
          <span>SkyMetropolis v2.0.0 Diagnostic Framework</span>
        </div>
      </div>
    </div>
  );
};
export default DevDashboard;
