import type { Settings } from '../types';
import { DRUMS } from './drums';

/**
 * The five 4-quaver rhythm groups, in ABC notation:
 * `x` = note (replaced with a random drum) and `z` = rest.
 */
export const PATTERNS = ['xxxx', 'zxxx', 'xzxx', 'xxzx', 'xxxz'];

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function buildGroup(drumIds: string[]): string {
  const drums = DRUMS.filter((drum) => drumIds.includes(drum.id));
  if (drums.length === 0) return 'zzzz';
  const pickNote = () => randomItem(drums).abc;
  return randomItem(PATTERNS).replace(/x/g, pickNote);
}

function abcHeader(title: string, bpm: number): string[] {
  return [
    'X:1',
    `T:${title}`,
    'L:1/8',
    'M:4/4',
    `Q:1/4=${bpm}`,
    'K:C clef=perc',
    'V: hands, stem=up',
  ];
}

/**
 * Generate a complete ABC source string for the given settings.
 * Two 4-quaver groups fill a 4/4 bar; an odd group count is padded with rests.
 */
export function generateMusic(settings: Settings): string {
  const { bpm, groups, drumIds } = settings;
  const bars: string[] = [];

  for (let i = 0; i < groups; i += 2) {
    const first = buildGroup(drumIds);
    const second = i + 1 < groups ? buildGroup(drumIds) : 'zzzz';
    bars.push(`| ${first} ${second} |`);
  }

  return [...abcHeader('Drum Exercise', bpm), ...bars].join('\n');
}

/** Generate a single random 4-quaver group for flashcard mode. */
export function generateFlashcard(settings: Settings): string {
  const { bpm, drumIds } = settings;
  const group = buildGroup(drumIds);
  return [...abcHeader('Drum Flashcard', bpm), `| ${group} |`].join('\n');
}
