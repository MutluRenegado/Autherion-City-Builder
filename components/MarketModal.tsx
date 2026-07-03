/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MarketState, marketService } from '../services/market';
import { ECONOMY_CONFIG } from '../config/economy/economy.config';
import { economyService } from '../services/economy';

interface MarketModalProps {
  initialResourceId?: string;
  onClose: () => void;
}

export const MarketModal: React.FC<MarketModalProps> = ({ initialResourceId, onClose }) => {
  const [marketState, setMarketState] = useState<MarketState>(marketService.getState());
  const [coins, setCoins] = useState(economyService.getState().coins);

  useEffect(() => {
    const unsubMarket = marketService.subscribe(setMarketState);
    const unsubEconomy = economyService.subscribe((state) => setCoins(state.coins));

    return () => {
      unsubMarket();
      unsubEconomy();
    };
  }, []);

  useEffect(() => {
    if (initialResourceId) {
      setTimeout(() => {
        const el = document.getElementById(`market-resource-${initialResourceId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 200);
    }
  }, [initialResourceId]);

  const handleBuy = (resourceId: string, amount: number) => {
    const price = marketService.getBuyPrice(resourceId, amount);
    if (economyService.removeCoins(price, 'market_buy')) {
      marketService.addResource(resourceId, amount);
      marketService.adjustPriceOnTrade(resourceId, true, amount);
    }
  };

  const handleSell = (resourceId: string, amount: number) => {
    if (marketService.removeResource(resourceId, amount)) {
      const revenue = marketService.getSellPrice(resourceId, amount);
      economyService.addCoins(revenue, 'market_sell');
      marketService.adjustPriceOnTrade(resourceId, false, amount);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center pointer-events-auto p-4">
      <div className="bg-slate-900 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-700 shadow-2xl">
        {/* Header */}
        <div className="p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">⚖️</span>
            <div>
              <h2 className="text-xl font-bold text-white">Global Market</h2>
              <p className="text-slate-400 text-sm">Trade resources and manage inventory</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-slate-900 px-4 py-2 rounded-lg border border-yellow-500/30 flex items-center space-x-2">
              <span className="text-yellow-400 font-bold">💰 {Math.floor(coins).toLocaleString()}</span>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors text-2xl"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {Object.entries(ECONOMY_CONFIG.RESOURCES).map(([id, config]) => {
              const currentPrice = marketState.prices[id] || config.baseValue;
              const buyPrice = marketService.getBuyPrice(id, 1);
              const sellPrice = marketService.getSellPrice(id, 1);
              const inventory = marketState.inventory[id] || 0;
              const priceHistory = marketState.priceHistory[id] || [];
              
              // Simple trend indicator
              const firstPrice = priceHistory[0] || config.baseValue;
              const lastPrice = priceHistory[priceHistory.length - 1] || config.baseValue;
              const trend = lastPrice > firstPrice ? '↗️' : lastPrice < firstPrice ? '↘️' : '➡️';
              const trendColor = lastPrice > firstPrice ? 'text-green-400' : lastPrice < firstPrice ? 'text-red-400' : 'text-slate-400';
              const isTarget = initialResourceId === id;

              return (
                <div 
                  key={id} 
                  id={`market-resource-${id}`}
                  className={`p-4 rounded-xl border transition-all duration-300 flex flex-col md:flex-row justify-between items-center gap-4
                    ${isTarget 
                      ? 'bg-cyan-950/40 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.3)] scale-[1.01]' 
                      : 'bg-slate-800/50 border-slate-700/50 hover:border-slate-650'
                    }
                  `}
                >
                  
                  {/* Left Side: Info */}
                  <div className="flex items-center space-x-4 min-w-[200px]">
                    <div className="text-4xl bg-slate-700 w-16 h-16 rounded-xl flex items-center justify-center shadow-inner">
                      { (config as any).icon || '📦' }
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{config.name}</h3>
                      <p className="text-slate-400 text-sm">Value: {Math.floor(config.baseValue)}</p>
                    </div>
                  </div>

                  {/* Middle: Stats */}
                  <div className="flex-1 flex justify-around w-full">
                    <div className="text-center">
                      <p className="text-slate-400 text-xs uppercase tracking-wide">Market Price</p>
                      <p className={`text-xl font-mono font-bold ${trendColor}`}>
                        {trend} {Math.floor(currentPrice)}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-slate-400 text-xs uppercase tracking-wide">Inventory</p>
                      <p className="text-xl font-mono font-bold text-white">
                        {Math.floor(inventory)}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Actions */}
                  <div className="flex flex-col sm:flex-row gap-2 min-w-[200px]">
                    <button
                      onClick={() => handleBuy(id, 10)}
                      disabled={coins < buyPrice * 10}
                      className="flex-1 bg-green-600/20 hover:bg-green-600/40 text-green-400 border border-green-600/50 rounded-lg px-4 py-2 font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-between items-center"
                    >
                      <span>Buy 10</span>
                      <span className="text-sm opacity-80">{Math.floor(buyPrice * 10)}</span>
                    </button>
                    <button
                      onClick={() => handleSell(id, 10)}
                      disabled={inventory < 10}
                      className="flex-1 bg-red-600/20 hover:bg-red-600/40 text-red-400 border border-red-600/50 rounded-lg px-4 py-2 font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-between items-center"
                    >
                      <span>Sell 10</span>
                      <span className="text-sm opacity-80">{Math.floor(sellPrice * 10)}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
