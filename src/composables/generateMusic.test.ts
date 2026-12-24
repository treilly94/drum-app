import { describe, expect, it } from 'vitest';
import { generateMusic } from './generateMusic';

describe('generateMusic', () => {
  it('produces a valid ABC header with the requested BPM', () => {
    const abc = generateMusic({
      bpm: 72,
      groups: 4,
      mode: 'sheet',
      drumIds: ['snare'],
    });

    expect(abc).toContain('X:1');
    expect(abc).toContain('Q:1/4=72');
    expect(abc).toContain('K:C clef=perc');
  });

  it('emits two groups per 4/4 bar and pads an odd group count with rests', () => {
    const abc = generateMusic({
      bpm: 60,
      groups: 5,
      mode: 'sheet',
      drumIds: ['snare'],
    });

    // Five groups => three bars (two full bars + one padded bar)
    const bars = abc.split('\n').filter((line) => line.startsWith('|') && line.endsWith('|'));
    expect(bars).toHaveLength(3);

    const lastBar = bars[bars.length - 1];
    expect(lastBar).toContain('zzzz');
  });

  it('only uses notes from the selected drum kits', () => {
    const abc = generateMusic({
      bpm: 60,
      groups: 4,
      mode: 'sheet',
      drumIds: ['kick'],
    });

    // Kick maps to abc note 'F'; extract just the bar lines
    const bars = abc.split('\n').filter((line) => line.startsWith('|') && line.endsWith('|'));
    const notes = bars.join(' ').replace(/[|\s]/g, '');
    expect(notes).toMatch(/^[Fzr]+$/);
  });
});
