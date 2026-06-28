/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { eventBus } from '../events/EventBus';

export class SimulationLoop {
  private isRunning: boolean = false;
  private timerId: any = null;
  private tickRateMs: number = 2000;
  private tickCount: number = 0;
  private onTickCallback?: (dt: number) => void;

  constructor(tickRateMs: number = 2000, onTick?: (dt: number) => void) {
    this.tickRateMs = tickRateMs;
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

  public setTickRate(rateMs: number): void {
    this.tickRateMs = Math.max(100, rateMs);
    if (this.isRunning) {
      this.stop();
      this.start();
    }
  }

  private scheduleNextTick(): void {
    this.timerId = setInterval(() => {
      this.tick();
    }, this.tickRateMs);
  }

  private tick(): void {
    if (!this.isRunning) return;
    this.tickCount++;
    const dt = this.tickRateMs / 1000;

    if (this.onTickCallback) {
      try {
        this.onTickCallback(dt);
      } catch (e) {
        console.error('[SimulationLoop] Exception in tick callback:', e);
      }
    }

    eventBus.emit('SIMULATION_TICK', { tick: this.tickCount, dt });
  }

  public getIsRunning(): boolean {
    return this.isRunning;
  }

  public getTickCount(): number {
    return this.tickCount;
  }
}
