/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../engine/events/EventBus';
import { ECONOMY_CONFIG } from '../config/economy/economy.config';

export type ResourceType = string;
export interface TradeContract {
  id: string;
  type: 'buy' | 'sell';
  resourceId: string;
  amount: number;
  pricePerUnit: number;
  expiresAt: number;
  sellerCityName?: string;
  totalCost?: number;
  status?: string;
}

export interface MarketState {
  inventory: Record<string, number>; // Resource ID -> amount
  prices: Record<string, number>;    // Resource ID -> current price
  priceHistory: Record<string, number[]>; // For graph UI
  marketDemand: Record<string, number>; // Virtual demand metric
}

type MarketListener = (state: MarketState) => void;

class MarketService {
  private state: MarketState = {
    inventory: {},
    prices: {},
    priceHistory: {},
    marketDemand: {},
  };
  private listeners: MarketListener[] = [];

  constructor() {
    this.initializeMarket();
  }

  private initializeMarket() {
    const defaultInventory: Record<string, number> = {
      Wood: 50,
      Stone: 0,
      Food: 0,
    };
    
    // Set initial prices to base value
    for (const [id, config] of Object.entries(ECONOMY_CONFIG.RESOURCES)) {
      this.state.prices[id] = config.baseValue;
      this.state.inventory[id] = defaultInventory[id] || 0;
      this.state.priceHistory[id] = [config.baseValue];
      this.state.marketDemand[id] = 1.0;
    }
  }

  public getState(): MarketState {
    return this.state;
  }

  public setState(savedState: MarketState) {
    this.state = savedState;
    this.emit();
  }

  // --- Inventory Management (Global) ---

  public getResource(id: string): number {
    return this.state.inventory[id] || 0;
  }

  public addResource(id: string, amount: number) {
    this.state.inventory[id] = (this.state.inventory[id] || 0) + amount;
    this.emit();
  }

  public removeResource(id: string, amount: number): boolean {
    const current = this.state.inventory[id] || 0;
    if (current >= amount) {
      this.state.inventory[id] = current - amount;
      this.emit();
      return true;
    }
    return false;
  }

  // --- Market Mechanics (Buy/Sell) ---

  // Returns total cost if purchased
  public getBuyPrice(id: string, amount: number): number {
    return (this.state.prices[id] || ECONOMY_CONFIG.RESOURCES[id]?.baseValue || 0) * amount * 1.1; // 10% market premium
  }

  // Returns total revenue if sold
  public getSellPrice(id: string, amount: number): number {
    return (this.state.prices[id] || ECONOMY_CONFIG.RESOURCES[id]?.baseValue || 0) * amount * 0.9; // 10% market tax
  }

  public simulateMarketTick() {
    // Every tick, prices naturally drift towards base value, simulating global AI trade stabilizing the market
    const { BASELINE_DRIFT_RATE, MIN_PRICE_FLOOR, MAX_PRICE_CEILING } = ECONOMY_CONFIG.MARKET;
    
    for (const [id, config] of Object.entries(ECONOMY_CONFIG.RESOURCES)) {
      const currentPrice = this.state.prices[id];
      const targetPrice = config.baseValue;
      
      let nextPrice = currentPrice + (targetPrice - currentPrice) * BASELINE_DRIFT_RATE;
      
      // Clamp prices
      const min = targetPrice * MIN_PRICE_FLOOR;
      const max = targetPrice * MAX_PRICE_CEILING;
      if (nextPrice < min) nextPrice = min;
      if (nextPrice > max) nextPrice = max;

      this.state.prices[id] = nextPrice;
      
      // Keep history limited to 20 ticks
      this.state.priceHistory[id].push(nextPrice);
      if (this.state.priceHistory[id].length > 20) {
        this.state.priceHistory[id].shift();
      }
    }
    this.emit();
  }

  public adjustPriceOnTrade(id: string, isBuy: boolean, amount: number) {
    const config = ECONOMY_CONFIG.RESOURCES[id];
    if (!config) return;

    const volatility = config.volatility || 0.1;
    const currentPrice = this.state.prices[id];

    // Buying increases price, selling decreases price
    let changePct = isBuy 
      ? ECONOMY_CONFIG.MARKET.PRICE_IMPACT_PER_BUY * amount * volatility
      : -ECONOMY_CONFIG.MARKET.PRICE_IMPACT_PER_SELL * amount * volatility;
    
    this.state.prices[id] = currentPrice * (1 + changePct);
    
    // Immediate clamp to avoid absurd single-trade swings
    const targetPrice = config.baseValue;
    const min = targetPrice * ECONOMY_CONFIG.MARKET.MIN_PRICE_FLOOR;
    const max = targetPrice * ECONOMY_CONFIG.MARKET.MAX_PRICE_CEILING;
    if (this.state.prices[id] < min) this.state.prices[id] = min;
    if (this.state.prices[id] > max) this.state.prices[id] = max;

    this.emit();
  }

  // --- Events ---
  public subscribe(listener: MarketListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private emit() {
    this.listeners.forEach(l => l(this.state));
  }

  // --- Trade Contracts ---

  private contracts: TradeContract[] = [];
  private contractListeners: ((contracts: TradeContract[]) => void)[] = [];

  public onContractsUpdated(listener: (contracts: TradeContract[]) => void): () => void {
    this.contractListeners.push(listener);
    listener(this.contracts);
    return () => {
      this.contractListeners = this.contractListeners.filter(l => l !== listener);
    };
  }

  private emitContracts() {
    this.contractListeners.forEach(l => l(this.contracts));
  }

  public async createTradeContract(resource: ResourceType, amount: number, price: number) {
    const contract: TradeContract = {
      id: Math.random().toString(36).substring(2, 9),
      type: 'sell',
      resourceId: resource,
      amount,
      pricePerUnit: price,
      expiresAt: Date.now() + 86400000,
      sellerCityName: 'Local City',
      totalCost: amount * price,
      status: 'active'
    };
    this.contracts.push(contract);
    this.emitContracts();
  }

  public async executeContractPurchase(id: string) {
    const contract = this.contracts.find(c => c.id === id);
    if (contract && contract.status === 'active') {
      contract.status = 'fulfilled';
      
      // Perform inventory transfer if we had a more complete economy integration
      // this.addResource(contract.resourceId, contract.amount);
      // economyService.spendMoney(contract.totalCost);

      this.emitContracts();
    }
  }

  public loadDemoState() {
    const defaultInventory: Record<string, number> = {
      Wood: 1200,
      Stone: 850,
      Food: 1500,
      IronOre: 350,
      Coal: 400,
      Gold: 150,
      Steel: 120,
      Oil: 80,
      IronTools: 180,
      HandTools: 220,
      Weapons: 90,
      Furniture: 110,
      Grain: 400,
      Flour: 250,
      Bread: 600,
      Water: 1000,
      Firewood: 500
    };

    // Set prices and inventories
    for (const [id, config] of Object.entries(ECONOMY_CONFIG.RESOURCES)) {
      this.state.prices[id] = config.baseValue * (1 + (Math.random() * 0.2 - 0.1));
      this.state.inventory[id] = defaultInventory[id] || 0;
      this.state.priceHistory[id] = [
        config.baseValue * 0.9,
        config.baseValue * 0.95,
        config.baseValue * 1.05,
        this.state.prices[id]
      ];
      this.state.marketDemand[id] = 1.0 + Math.random() * 0.5;
    }

    // Set up trade contracts
    this.contracts = [
      {
        id: 'c_demo_1',
        type: 'sell',
        resourceId: 'Wood',
        amount: 500,
        pricePerUnit: Math.round(ECONOMY_CONFIG.RESOURCES['Wood'].baseValue * 0.9),
        expiresAt: Date.now() + 86400000 * 2,
        sellerCityName: 'Local City',
        totalCost: 500 * Math.round(ECONOMY_CONFIG.RESOURCES['Wood'].baseValue * 0.9),
        status: 'active'
      },
      {
        id: 'c_demo_2',
        type: 'sell',
        resourceId: 'Bread',
        amount: 300,
        pricePerUnit: Math.round(ECONOMY_CONFIG.RESOURCES['Bread'].baseValue * 0.95),
        expiresAt: Date.now() + 86400000 * 3,
        sellerCityName: 'Local City',
        totalCost: 300 * Math.round(ECONOMY_CONFIG.RESOURCES['Bread'].baseValue * 0.95),
        status: 'active'
      }
    ];

    this.emit();
    this.emitContracts();
  }
}

export const marketService = new MarketService();
