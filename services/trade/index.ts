/**
 * SkyMetropolis V1 — Trade Market & Resource Supply Chain Service
 */

import { firebaseService } from '../firebase';
import { analyticsService } from '../analytics';
import { activityLogService } from '../activity';
import { economyService } from '../economy';

export type ResourceType = 'electricity' | 'water' | 'materials' | 'tech';

export interface TradeContract {
  id: string;
  sellerCityName: string;
  resource: ResourceType;
  amount: number; // units per day
  pricePerUnit: number;
  totalCost: number;
  status: 'active' | 'completed' | 'cancelled';
}

type TradeCallback = (contracts: TradeContract[]) => void;

export class TradeMarketService {
  private static instance: TradeMarketService;
  private activeContracts: TradeContract[] = [];
  private listeners: TradeCallback[] = [];

  private constructor() {
    this.initDefaultContracts();
  }

  public static getInstance(): TradeMarketService {
    if (!TradeMarketService.instance) {
      TradeMarketService.instance = new TradeMarketService();
    }
    return TradeMarketService.instance;
  }

  private initDefaultContracts() {
    this.activeContracts = [
      {
        id: 'trade-1',
        sellerCityName: 'HydroGrid Valley',
        resource: 'electricity',
        amount: 50,
        pricePerUnit: 2,
        totalCost: 100,
        status: 'active'
      },
      {
        id: 'trade-2',
        sellerCityName: 'Aqua Pure Springs',
        resource: 'water',
        amount: 40,
        pricePerUnit: 3,
        totalCost: 120,
        status: 'active'
      }
    ];
  }

  public onContractsUpdated(cb: TradeCallback): () => void {
    this.listeners.push(cb);
    cb(this.activeContracts);
    return () => {
      this.listeners = this.listeners.filter(l => l !== cb);
    };
  }

  public async createTradeContract(resource: ResourceType, amount: number, pricePerUnit: number): Promise<boolean> {
    const newContract: TradeContract = {
      id: 'trade-' + Math.random().toString(36).substring(2, 11),
      sellerCityName: 'Your Metropolis',
      resource,
      amount,
      pricePerUnit,
      totalCost: amount * pricePerUnit,
      status: 'active'
    };

    this.activeContracts.push(newContract);
    this.listeners.forEach(cb => cb(this.activeContracts));

    await activityLogService.logEvent('Created Trade Contract', `Offered ${amount} units of ${resource} at $${pricePerUnit}/unit.`);
    analyticsService.trackEvent('trade_contract_created', { resource, amount, pricePerUnit });

    return true;
  }

  public async executeContractPurchase(contractId: string): Promise<boolean> {
    const contract = this.activeContracts.find(c => c.id === contractId);
    if (!contract || contract.status !== 'active') return false;

    const success = economyService.spendCoins(contract.totalCost, 'trade_contract_purchase');
    if (!success) {
      console.warn("[TradeMarketService] Insufficient funds to execute trade purchase.");
      return false;
    }
    contract.status = 'completed';
    this.listeners.forEach(cb => cb(this.activeContracts));

    await activityLogService.logEvent('Executed Trade Contract', `Purchased ${contract.amount} ${contract.resource} from ${contract.sellerCityName} for $${contract.totalCost}.`);
    analyticsService.trackEvent('trade_contract_executed', { contractId, totalCost: contract.totalCost });

    return true;
  }
}

export const tradeMarketService = TradeMarketService.getInstance();
