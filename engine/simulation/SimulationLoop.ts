/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../events/EventBus';

export class SimulationLoop {
  private isRunning: boolean = false;
  private timerId: any = null;
  private baseTickRateMs: number = 2000;
  private speedMultiplier: number = 1;
  private tickCount: number = 0;
  private onTickCallback?: (dt: number) => void;
  private lastTickTime: number = 0;

  constructor(baseTickRateMs: number = 2000, onTick?: (dt: number) => void) {
    this.baseTickRateMs = baseTickRateMs;
    this.onTickCallback = onTick;
  }

  public start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.scheduleNextTick();
    eventBus.emit('SIMULATION_STARTED');
  }

  public stop(): void {
    if (!this.isRunning) return;
    this.isRunning = false;
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    eventBus.emit('SIMULATION_STOPPED');
  }

  public setSpeed(multiplier: number): void {
    this.speedMultiplier = Math.max(0, multiplier);
    if (this.isRunning) {
      this.stop();
      if (this.speedMultiplier > 0) {
        this.start();
      }
    }
  }

  public getSpeed(): number {
    return this.speedMultiplier;
  }

  public getTickRateMs(): number {
    return this.baseTickRateMs / Math.max(0.1, this.speedMultiplier);
  }

  public setBaseTickRate(rateMs: number): void {
    this.baseTickRateMs = Math.max(100, rateMs);
    if (this.isRunning && this.speedMultiplier > 0) {
      this.stop();
      this.start();
    }
  }

  private scheduleNextTick(): void {
    if (this.speedMultiplier <= 0) return;
    this.timerId = setInterval(() => {
      this.tick();
    }, this.getTickRateMs());
  }

  private tick(): void {
    if (!this.isRunning) return;
    this.tickCount++;
    this.lastTickTime = Date.now();
    // dt is always the logical base tick rate in seconds (deterministic simulation)
    const dt = this.baseTickRateMs / 1000;

    if (this.onTickCallback) {
      try {
        this.onTickCallback(dt);
      } catch (e) {
        console.error('[SimulationLoop] Exception in tick callback:', e);
      }
    }

    eventBus.emit('SIMULATION_TICK', { tick: this.tickCount, dt });
  }

  /**
   * Process offline progression catchup deterministically
   */
  public processOfflineCatchup(offlineMs: number): void {
    const missedTicks = Math.floor(offlineMs / this.baseTickRateMs);
    if (missedTicks <= 0) return;

    // Cap at a reasonable max to prevent complete freezing (e.g., 1000 ticks max)
    const ticksToSimulate = Math.min(missedTicks, 1000);
    console.log(`[SimulationLoop] Catching up ${ticksToSimulate} missed ticks from ${offlineMs}ms offline...`);
    
    // Disable events temporarily during catchup to prevent UI spam
    const wasRunning = this.isRunning;
    if (wasRunning) this.stop();
    
    for (let i = 0; i < ticksToSimulate; i++) {
      this.tickCount++;
      const dt = this.baseTickRateMs / 1000;
      if (this.onTickCallback) {
        try {
          this.onTickCallback(dt);
        } catch (e) {}
      }
    }

    if (wasRunning) this.start();
    eventBus.emit('OFFLINE_CATCHUP_COMPLETE', { simulatedTicks: ticksToSimulate });
  }

  public getIsRunning(): boolean {
    return this.isRunning;
  }

  public getTickCount(): number {
    return this.tickCount;
  }
}
