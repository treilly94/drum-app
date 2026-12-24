import type { Drum, Settings } from '../types';

/**
 * The eight available drum kits, with their abcjs note values.
 * `!style=x!` note heads are used for cymbals.
 */
export const DRUMS: Drum[] = [
  { id: 'kick', label: 'Kick', abc: 'F' },
  { id: 'snare', label: 'Snare', abc: 'c' },
  { id: 'highTom', label: 'High Tom', abc: 'e' },
  { id: 'midTom', label: 'Mid Tom', abc: 'd' },
  { id: 'floorTom', label: 'Floor Tom', abc: 'A' },
  { id: 'hiHat', label: 'Hi-Hat', abc: '!style=x!g' },
  { id: 'ride', label: 'Ride', abc: '!style=x!f' },
  { id: 'crash', label: 'Crash', abc: "!style=x!A'" },
];

export const DEFAULT_DRUM_IDS = DRUMS.map((drum) => drum.id);

export const DEFAULT_SETTINGS: Settings = {
  bpm: 60,
  groups: 8,
  mode: 'sheet',
  drumIds: DEFAULT_DRUM_IDS,
};
