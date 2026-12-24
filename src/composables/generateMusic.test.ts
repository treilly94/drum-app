import { describe, expect, it } from 'vitest';
import { generateMusic } from './generateMusic';

describe('generateMusic', () => {
  it('produces a valid ABC header without a tempo', () => {
    const abc = generateMusic({
      bpm: 72,
      groups: 4,
      mode: 'sheet',
      drumIds: ['snare'],
    });

    expect(abc).toContain('X:1');
    expect(abc).not.toContain('Q:');
    expect(abc).toContain('K:C clef=perc');
  });

  it('emits four groups per 4/4 bar and pads an odd group count with rests', () => {
    const abc = generateMusic({
      bpm: 60,
      groups: 5,
      mode: 'sheet',
      drumIds: ['snare'],
    });

    // Five groups => two bars (one full bar of 4 groups + one padded bar with 1 group and 3 rests)
    const bars = abc.split('\n').filter((line) => line.startsWith('|') && line.endsWith('|'));
    expect(bars).toHaveLength(2);

    const lastBar = bars[bars.length - 1];
    expect(lastBar).toContain('zzzz');
  });

  it('only uses notes from the selected drum kits and includes rests as z', () => {
    const abc = generateMusic({
      bpm: 60,
      groups: 20,
      mode: 'sheet',
      drumIds: ['kick'],
    });

    // Kick maps to abc note 'F'; extract just the bar lines
    const bars = abc.split('\n').filter((line) => line.startsWith('|') && line.endsWith('|'));
    const notes = bars.join(' ').replace(/[|\s]/g, '');
    expect(notes).toMatch(/^[Fz]+$/);
    // At least one 'z' (rest) should appear somewhere — randomize with 4 groups
    // and 5 possible patterns where 1/5 use rest
    expect(notes).toMatch(/z/);
  });
});
