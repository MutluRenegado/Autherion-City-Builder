import React, { useState, useEffect } from 'react';
import { marketService, TradeContract, ResourceType } from '../../services/market';
import { ShoppingCart, TrendingUp, Zap, Droplet, Box, Cpu, X, Check } from 'lucide-react';

const tradeMarketService = marketService as any;

interface TradeMarketModalProps {
  initialResourceId?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const TradeMarketModal: React.FC<TradeMarketModalProps> = ({ initialResourceId, isOpen, onClose }) => {
  const [contracts, setContracts] = useState<TradeContract[]>([]);
  const [resource, setResource] = useState<ResourceType>('electricity');
  const [amount, setAmount] = useState(50);
  const [price, setPrice] = useState(2);

  useEffect(() => {
    const unsub = tradeMarketService.onContractsUpdated((c: any) => setContracts([...c]));
    return () => unsub();
  }, []);

  useEffect(() => {
    if (initialResourceId) {
      const id = initialResourceId.toLowerCase();
      if (['electricity', 'water', 'materials', 'tech'].includes(id)) {
        setResource(id as ResourceType);
      } else if (['wood', 'stone', 'coal', 'ironore', 'firewood', 'grain', 'flour', 'bread'].includes(id)) {
        setResource('materials');
      } else if (['irontools', 'handtools', 'steel', 'furniture', 'weapons'].includes(id)) {
        setResource('tech');
      }
    }
  }, [initialResourceId]);

  if (!isOpen) return null;

  const handleCreateOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    await tradeMarketService.createTradeContract(resource, amount, price);
  };

  const handleBuy = async (id: string) => {
    await tradeMarketService.executeContractPurchase(id);
  };

  const getResourceIcon = (r: ResourceType) => {
    switch (r) {
      case 'electricity': return <Zap className="w-4 h-4 text-amber-400" />;
      case 'water': return <Droplet className="w-4 h-4 text-cyan-400" />;
      case 'materials': return <Box className="w-4 h-4 text-orange-400" />;
      case 'tech': return <Cpu className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-teal-900 p-5 flex justify-between items-center border-b border-emerald-800/40">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-500/20 rounded-xl border border-emerald-400/30">
              <ShoppingCart className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide">Regional Commodity Trade Exchange</h2>
              <p className="text-xs text-emerald-200/80">Import & export critical city power, water, and building resources</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200 text-xs">
          
          {/* Active Market Contracts */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Available Trade Contracts</h3>
            <div className="space-y-2">
              {contracts.map(c => (
                <div key={c.id} className="bg-slate-800/50 border border-slate-700/50 p-3.5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-900 rounded-lg border border-slate-700">
                      {getResourceIcon(c.resourceId)}
                    </div>
                    <div>
                      <div className="font-bold text-white flex items-center gap-2 text-sm capitalize">
                        <span>{c.amount} units</span>
                        <span className="text-sm font-bold text-slate-200 capitalize">{c.resourceId}</span>
                        <span className="text-xs font-normal text-slate-400">from {c.sellerCityName}</span>
                      </div>
                      <div className="text-slate-400 mt-0.5">Price: ${c.pricePerUnit}/unit • Total: <span className="text-emerald-400 font-bold">${c.totalCost}</span></div>
                    </div>
                  </div>

                  {c.status === 'active' ? (
                    <button 
                      onClick={() => handleBuy(c.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-lg transition-all shadow-sm"
                    >
                      Purchase Contract
                    </button>
                  ) : (
                    <span className="text-slate-500 font-semibold flex items-center gap-1">
                      <Check className="w-4 h-4 text-emerald-400" /> Fulfilled
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Offer Export Form */}
          <form onSubmit={handleCreateOffer} className="bg-slate-800/30 border border-slate-800 p-4 rounded-xl space-y-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Issue Export Trade Offer</span>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Resource</label>
                <select 
                  value={resource} 
                  onChange={(e) => setResource(e.target.value as ResourceType)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 focus:outline-none focus:border-emerald-500 capitalize"
                >
                  <option value="electricity">Electricity</option>
                  <option value="water">Water</option>
                  <option value="materials">Materials</option>
                  <option value="tech">Tech Components</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Quantity (Units)</label>
                <input 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Price / Unit ($)</label>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold py-2 rounded-lg transition-all shadow-sm">
              Post Export Offer
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
