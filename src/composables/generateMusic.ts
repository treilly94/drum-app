import type { Settings } from '../types';
import { DRUMS } from './drums';

/**
 * The five 4-semiquaver rhythm groups, in ABC notation:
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

function abcHeader(): string[] {
  return ['X:1', 'L:1/16', 'M:4/4', 'K:C clef=perc', 'V: hands, stem=up', '%%stretchlast 1'];
}

/**
 * Generate a complete ABC source string for the given settings.
 * Four 4-semiquaver groups fill a 4/4 bar; an odd group count is padded with rests.
 */
export function generateMusic(settings: Settings): string {
  const { groups, drumIds } = settings;
  const bars: string[] = [];

  for (let i = 0; i < groups; i += 4) {
    const g1 = buildGroup(drumIds);
    const g2 = i + 1 < groups ? buildGroup(drumIds) : 'zzzz';
    const g3 = i + 2 < groups ? buildGroup(drumIds) : 'zzzz';
    const g4 = i + 3 < groups ? buildGroup(drumIds) : 'zzzz';
    bars.push(`| ${g1} ${g2} ${g3} ${g4} |`);
  }

  return [...abcHeader(), ...bars].join('\n');
}

/** Generate a single random 4-semiquaver group for flashcard mode. */
export function generateFlashcard(settings: Settings): string {
  const { drumIds } = settings;
  const group = buildGroup(drumIds);
  return [...abcHeader(), `| ${group} |`].join('\n');
}
