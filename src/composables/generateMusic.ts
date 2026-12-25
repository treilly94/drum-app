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

/** Alternating hand sticking for the four positions of a group, starting on the right. */
const STICKING = ['R', 'L'] as const;

/**
 * Build one 4-semiquaver group. When `sticking` is true every position
 * (notes *and* rests) is prefixed with its ABC annotation ("R" or "L").
 */
function buildGroup(drumIds: string[], sticking: boolean): string {
  const drums = DRUMS.filter((drum) => drumIds.includes(drum.id));
  if (drums.length === 0) return sticking ? '"R"z "L"z "R"z "L"z' : 'zzzz';
  const pickNote = () => randomItem(drums).abc;
  const group = randomItem(PATTERNS).replace(/x/g, pickNote);
  if (!sticking) return group;
  return group
    .split('')
    .map((ch, i) => `"${STICKING[i % 2]}"${ch}`)
    .join(' ');
}

function abcHeader(): string[] {
  return ['X:1', 'L:1/16', 'M:4/4', 'K:C clef=perc', 'V: hands, stem=up', '%%stretchlast 1'];
}

/**
 * Generate a complete ABC source string for the given settings.
 * Four 4-semiquaver groups fill a 4/4 bar; an odd group count is padded with rests.
 */
export function generateMusic(settings: Settings): string {
  const { groups, drumIds, sticking } = settings;
  const bars: string[] = [];

  for (let i = 0; i < groups; i += 4) {
    const g1 = buildGroup(drumIds, sticking);
    const g2 = i + 1 < groups ? buildGroup(drumIds, sticking) : buildGroup([], sticking);
    const g3 = i + 2 < groups ? buildGroup(drumIds, sticking) : buildGroup([], sticking);
    const g4 = i + 3 < groups ? buildGroup(drumIds, sticking) : buildGroup([], sticking);
    bars.push(`| ${g1} ${g2} ${g3} ${g4} |`);
  }

  return [...abcHeader(), ...bars].join('\n');
}

/** Generate a single random 4-semiquaver group for flashcard mode. */
export function generateFlashcard(settings: Settings): string {
  const { drumIds, sticking } = settings;
  const group = buildGroup(drumIds, sticking);
  return [...abcHeader(), `| ${group} |`].join('\n');
}
