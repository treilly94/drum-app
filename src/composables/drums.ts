import type { Drum, Settings } from '../types';

/**
 * The five available drum kits, with their abcjs note values.
 */
export const DRUMS: Drum[] = [
  { id: 'kick', label: 'Kick', abc: 'F' },
  { id: 'snare', label: 'Snare', abc: 'c' },
  { id: 'highTom', label: 'High Tom', abc: 'e' },
  { id: 'midTom', label: 'Mid Tom', abc: 'd' },
  { id: 'floorTom', label: 'Floor Tom', abc: 'A' },
];

export const DEFAULT_DRUM_IDS = ['snare'];

export const DEFAULT_SETTINGS: Settings = {
  bpm: 60,
  bars: 4,
  mode: 'sheet',
  drumIds: DEFAULT_DRUM_IDS,
  sticking: true,
  cardSeconds: 3,
};
