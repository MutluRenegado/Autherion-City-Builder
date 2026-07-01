/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class DebugOverlay {
  private static instance: DebugOverlay;
  private isEnabled: boolean = false;
  private fps: number = 60;
  private lastTime: number = performance.now();
  private frameCount: number = 0;
  private drawCalls: number = 0;

  private constructor() {
    // Enabled only in non-production environments
    const isDev = (import.meta as any).env ? (import.meta as any).env.DEV : true;
    this.isEnabled = isDev;
  }

  public static getInstance(): DebugOverlay {
    if (!DebugOverlay.instance) {
      DebugOverlay.instance = new DebugOverlay();
    }
    return DebugOverlay.instance;
  }

  public tick(): void {
    if (!this.isEnabled) return;
    this.frameCount++;
    const now = performance.now();
    if (now - this.lastTime >= 1000) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.lastTime = now;
    }
  }

  public render(ctx: CanvasRenderingContext2D): void {
    if (!this.isEnabled) return;

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10, 10, 180, 100);

    ctx.fillStyle = '#4ade80';
    ctx.font = '12px monospace';
    ctx.fillText(`FPS: ${this.fps}`, 20, 30);
    ctx.fillText(`Draw Calls: ${this.drawCalls}`, 20, 50);
    ctx.fillText(`Memory: ${this.getMemoryUsage()}`, 20, 70);
    ctx.fillText(`Engine: v8.0.0 (Data-Driven)`, 20, 90);
    ctx.restore();
  }

  public incrementDrawCalls(): void {
    this.drawCalls++;
  }

  public resetDrawCalls(): void {
    this.drawCalls = 0;
  }

  private getMemoryUsage(): string {
    if ((performance as any).memory) {
      const used = (performance as any).memory.usedJSHeapSize / (1024 * 1024);
      return `${used.toFixed(1)} MB`;
    }
    return 'N/A';
  }

  public isDev(): boolean {
    return this.isEnabled;
  }
}

export const debugOverlay = DebugOverlay.getInstance();
