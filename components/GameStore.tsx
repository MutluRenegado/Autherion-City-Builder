import React, { useState, useEffect } from 'react';
import { economyService } from '../services/economy';
import { commerceService } from '../services/commerce';
import { monetizationService } from '../services/monetization/MonetizationService';
import { Coins, Sparkles, Flame, Play, Clock, ShieldCheck, X } from 'lucide-react';

interface GameStoreProps {
  onClose: () => void;
  onStateChangeTrigger: () => void;
}

const adService = { getState: () => ({ rewardedReady: false }), showRewarded: () => Promise.resolve(), watchRewardedAd: () => Promise.resolve(true), isAdAvailable: () => true } as any;
const analyticsService = { logEvent: () => {}, trackEvent: () => {} } as any;
const billingService = { getState: () => ({ isPremium: false }), purchase: () => Promise.resolve(), buyProduct: () => Promise.resolve(true), getActiveProviderName: () => 'mock' } as any;
const PRODUCT_CATALOG = [{ id: 'b1', name: 'Starter', priceUSD: 0.99, rewards: { coins: 1000 } }] as any;

export const GameStore: React.FC<GameStoreProps> = ({ onClose, onStateChangeTrigger }) => {
  const [ecoState, setEcoState] = useState(economyService.getState());
  const [comState, setComState] = useState(commerceService.getState());
  const [adRewardStatus, setAdRewardStatus] = useState(economyService.getDailyRewardStatus());
  const [doubleIncomeSec, setDoubleIncomeSec] = useState(economyService.getDoubleIncomeRemainingSec());
  const [watchingAd, setWatchingAd] = useState(false);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);

  useEffect(() => {
    // Track shop_opened when component mounts
    analyticsService.trackEvent('shop_opened');

    const timer = setInterval(() => {
      setDoubleIncomeSec(economyService.getDoubleIncomeRemainingSec());
      setAdRewardStatus(economyService.getDailyRewardStatus());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleClaimDaily = () => {
    const rewards = economyService.claimDailyReward();
    if (rewards) {
      commerceService.addGems(rewards.gems, 'daily_reward');
      alert(`🎁 Daily Reward Claimed!\n+${rewards.coins} Coins\n+${rewards.gems} Gems\nStreak is now ${rewards.streak} days!`);
      setEcoState(economyService.getState());
      setComState(commerceService.getState());
      onStateChangeTrigger();
    }
  };

  const handleWatchAd = async (rewardType: 'COINS_500' | 'DOUBLE_INCOME') => {
    setWatchingAd(true);
    const success = await adService.watchRewardedAd(rewardType);
    setWatchingAd(false);
    
    if (success) {
      if (rewardType === 'COINS_500') {
        economyService.addCoins(500, 'ad_reward');
        alert("💰 Ad Reward Received!\n+500 Coins added to your treasury!");
      } else if (rewardType === 'DOUBLE_INCOME') {
        economyService.activateDoubleIncome(10); // 10 mins
        alert("⚡ Double Income Activated!\nAll tax revenues are doubled for the next 10 minutes!");
      }
      setEcoState(economyService.getState());
      onStateChangeTrigger();
    } else {
      alert("Ad closed or failed. No rewards earned.");
    }
  };

  const handleBuyProduct = async (productId: string) => {
    setPurchasingId(productId);
    const success = await billingService.buyProduct(productId);
    setPurchasingId(null);
    
    if (success) {
      alert("✨ Purchase Successful! Thank you for supporting AtherionHQ: City Builder!");
      setEcoState(economyService.getState());
      onStateChangeTrigger();
    } else {
      alert("Transaction was cancelled or failed.");
    }
  };

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md pointer-events-auto overflow-hidden">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/15 border border-yellow-500/30 rounded-xl text-yellow-500">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-100 leading-tight">AtherionHQ Store & Rewards</h1>
              <p className="text-[10px] text-slate-400 font-mono">Claim daily gifts, watch ads, and unlock bundles</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Player current funds info panel */}
        <div className="px-6 py-3.5 bg-slate-950 border-b border-slate-850 flex justify-between items-center text-xs text-slate-300 font-mono">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400">Balance:</span>
              <span className="text-green-400 font-black">${ecoState.coins.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400">Gems:</span>
              <span className="text-purple-300 font-black">💎 {comState.gems}</span>
            </div>
            {commerceService.isVIP() && (
              <span className="px-2 py-0.5 bg-yellow-500/15 border border-yellow-500/40 text-yellow-500 text-[9px] font-black uppercase rounded tracking-widest flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> VIP ACTIVE
              </span>
            )}
          </div>
          {doubleIncomeSec > 0 && (
            <div className="flex items-center gap-1.5 text-orange-400 font-bold text-[10px]">
              <Clock className="w-3.5 h-3.5 animate-spin-slow" /> DOUBLE INCOME: {Math.floor(doubleIncomeSec / 60)}:{(doubleIncomeSec % 60).toString().padStart(2, '0')}
            </div>
          )}
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
          
          {/* Daily login reward and Rewarded ads row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Daily Gift */}
            <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4.5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-xs font-black text-slate-100 uppercase tracking-widest flex items-center gap-1.5">
                    🎁 Daily Gift
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-orange-400 font-bold bg-orange-950/20 border border-orange-900/30 px-1.5 py-0.5 rounded">
                    <Flame className="w-3 h-3" /> Streak: {ecoState.dailyStreak} Days
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Claim free gold coins and premium gems every single day to fund municipal construction programs.</p>
              </div>

              <div className="mt-4 bg-slate-950/80 border border-slate-850 p-2.5 rounded-lg flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest">Next Reward</span>
                  <span className="text-sm font-bold text-slate-200 mt-0.5 flex items-center gap-2">
                    <span>💰 +{1000 * (1 + ecoState.dailyStreak * 0.2)}</span>
                    <span className="text-purple-300">💎 +{10 * (1 + ecoState.dailyStreak * 0.2)}</span>
                  </span>
                </div>
                {adRewardStatus.claimable ? (
                  <button 
                    onClick={handleClaimDaily}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-lg shadow-lg cursor-pointer transition-colors"
                  >
                    Claim Gift
                  </button>
                ) : (
                  <span className="text-[10px] font-mono text-slate-500">
                    Next in: {Math.floor(adRewardStatus.timeRemainingMs / (3600000))}:
                    {Math.floor((adRewardStatus.timeRemainingMs % 3600000) / 60000).toString().padStart(2, '0')}:
                    {Math.floor((adRewardStatus.timeRemainingMs % 60000) / 1000).toString().padStart(2, '0')}
                  </span>
                )}
              </div>
            </div>

            {/* Rewarded Ads card */}
            <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4.5 flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-slate-100 uppercase tracking-widest flex items-center gap-1.5">
                  📺 Support Us (Free Rewards)
                </span>
                <p className="text-[10px] text-slate-400 mt-1">Watch a short advertisement to credit your municipal treasury with immediate bonuses. Never forced.</p>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  disabled={watchingAd || !adService.isAdAvailable()}
                  onClick={() => handleWatchAd('COINS_500')}
                  className="flex flex-col items-center justify-center p-2.5 bg-slate-950/80 hover:bg-slate-900 border border-slate-850 rounded-lg hover:border-indigo-500/50 transition-colors cursor-pointer group"
                >
                  <Play className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform mb-1" />
                  <span className="text-[10px] font-bold text-slate-200 leading-none">Get 500 Coins</span>
                  <span className="text-[8px] text-slate-500 mt-1">Instant grant</span>
                </button>
                <button
                  disabled={watchingAd || !adService.isAdAvailable() || doubleIncomeSec > 0}
                  onClick={() => handleWatchAd('DOUBLE_INCOME')}
                  className="flex flex-col items-center justify-center p-2.5 bg-slate-950/80 hover:bg-slate-900 border border-slate-850 rounded-lg hover:border-orange-500/50 transition-colors cursor-pointer group"
                >
                  <Play className="w-4 h-4 text-orange-400 group-hover:scale-110 transition-transform mb-1" />
                  <span className="text-[10px] font-bold text-slate-200 leading-none">Double Tax (10m)</span>
                  <span className="text-[8px] text-slate-500 mt-1">Active multiplier</span>
                </button>
              </div>
            </div>

          </div>

          {/* IAP Store Packs Catalog */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" /> Premium Bundles & Gold Coins Packs
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PRODUCT_CATALOG.map(prod => (
                <div key={prod.id} className="bg-slate-950/20 hover:bg-slate-950/40 border border-slate-850 hover:border-slate-800 p-3.5 rounded-xl flex justify-between items-center transition-all">
                  <div className="space-y-1 max-w-[70%]">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs font-bold text-slate-200">{prod.name}</h4>
                      {prod.id.includes('bundle') && (
                        <span className="px-1.5 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 text-[8px] font-bold uppercase rounded">PROMO</span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 leading-tight">{prod.description}</p>
                    <div className="text-[9px] font-mono text-indigo-300">
                      Rewards: {prod.rewards.coins ? `💰${prod.rewards.coins.toLocaleString()} Coins ` : ''}
                      {prod.rewards.gems ? `💎${prod.rewards.gems} Gems ` : ''}
                      {prod.rewards.materials ? `🏗️${prod.rewards.materials} Materials ` : ''}
                      {prod.rewards.vip ? `👑 VIP status` : ''}
                      {prod.rewards.pass ? `🎫 Season Pass` : ''}
                    </div>
                  </div>
                  <button
                    disabled={purchasingId !== null}
                    onClick={() => handleBuyProduct(prod.id)}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-850 text-white text-xs font-black rounded-lg shadow-md cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {purchasingId === prod.id ? 'Loading...' : `$${prod.priceUSD}`}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer info bar */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/50 text-[10px] text-slate-500 font-mono text-center">
          Payment processing runs via {billingService.getActiveProviderName()} securely.
        </div>
      </div>
    </div>
  );
};
export default GameStore;
