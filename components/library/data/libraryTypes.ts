/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DiscoveryState = 'hidden' | 'discovered' | 'researched' | 'mastered';

export type LibraryEntryType =
  | 'overview'
  | 'progression'
  | 'era'
  | 'chronicle'
  | 'building'
  | 'resource'
  | 'tech'
  | 'achievement'
  | 'unit'
  | 'civilization'
  | 'leader'
  | 'economy'
  | 'diplomacy'
  | 'combat'
  | 'help';

export interface LibraryEntry {
  id: string;
  name: string;
  type: LibraryEntryType;
  category: string; // e.g. "Housing", "Basic Resource", "Economy Guide"
  description: string;
  icon: string; // Emoji representing the entry
  era: number;  // The era this entry belongs to / unlocks in
  unlockHint?: string; // Text shown if locked
  details: Record<string, any>; // Flexible metadata for different entry types
  relatedIds?: string[]; // References to other LibraryEntry IDs
}

export type LibraryActionType =
  | 'trade'
  | 'buy'
  | 'sell'
  | 'build'
  | 'research'
  | 'recruit'
  | 'train'
  | 'upgrade'
  | 'locate'
  | 'inspect'
  | 'open_production'
  | 'open_timeline';

export interface LibraryAction {
  id: LibraryActionType;
  label: string;
  icon: string; // Emoji for button
  tooltip: string;
  className?: string; // Tailwind styles
}

export interface LibraryState {
  discovered: Record<string, DiscoveryState>; // entryId -> state
  favorites: string[]; // list of entryIds
  recentlyViewed: string[]; // list of entryIds
  searchHistory: string[];
  viewedNewUnlocks: string[]; // list of entryIds that have had their "new" state cleared
}
