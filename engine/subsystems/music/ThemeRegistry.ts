/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicTheme } from './MusicTheme';

export class ThemeRegistry {
  private activeTheme: MusicTheme | string = MusicTheme.Gameplay;

  public getActiveTheme(): MusicTheme | string {
    return this.activeTheme;
  }

  public setActiveTheme(theme: MusicTheme | string): void {
    this.activeTheme = theme;
    console.log(`[ThemeRegistry] Active theme updated to: ${theme}`);
  }
}

export const themeRegistry = new ThemeRegistry();
