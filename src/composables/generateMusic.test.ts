import { describe, expect, it } from 'vitest';
import { generateFlashcard, generateMusic } from './generateMusic';

describe('generateMusic', () => {
  it('produces a valid ABC header without a tempo', () => {
    const abc = generateMusic({
      bpm: 72,
      groups: 4,
      mode: 'sheet',
      drumIds: ['snare'],
      sticking: true,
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
      sticking: true,
    });

    // Five groups => two bars (one full bar of 4 groups + one padded bar with 1 group and 3 rests)
    const bars = abc.split('\n').filter((line) => line.startsWith('|') && line.endsWith('|'));
    expect(bars).toHaveLength(2);

    const lastBar = bars[bars.length - 1];
    // With sticking on, the padded rest group carries R/L annotations
    expect(lastBar).toContain('"R"z');
  });

  it('only uses notes from the selected drum kits and includes rests as z', () => {
    const abc = generateMusic({
      bpm: 60,
      groups: 20,
      mode: 'sheet',
      drumIds: ['kick'],
      sticking: true,
    });

    // Kick maps to abc note 'F'; extract just the bar lines
    const bars = abc.split('\n').filter((line) => line.startsWith('|') && line.endsWith('|'));
    const rawNotes = bars.join(' ').replace(/[|\s]/g, '');
    const notes = rawNotes.replace(/"/g, '').replace(/[RL]/g, '');
    expect(notes).toMatch(/^[Fz]+$/);
    // At least one 'z' (rest) should appear somewhere — randomize with 4 groups
    // and 5 possible patterns where 1/5 use rest
    expect(notes).toMatch(/z/);
    // Sticking annotations ("R" / "L") appear above every position
    expect(rawNotes).toMatch(/R|L/);
  });

  it('sticking starts on the right hand and alternates across every position', () => {
    const abc = generateMusic({
      bpm: 60,
      groups: 4,
      mode: 'sheet',
      drumIds: ['snare'],
      sticking: true,
    });

    const annotations = abc.match(/"[RL]"/g) ?? [];
    expect(annotations).toHaveLength(16); // 4 groups x 4 positions, rests included
    annotations.forEach((annotation, i) => {
      expect(annotation).toBe(i % 2 === 0 ? '"R"' : '"L"');
    });
  });

  it('omits sticking annotations when the setting is off', () => {
    const abc = generateMusic({
      bpm: 60,
      groups: 4,
      mode: 'sheet',
      drumIds: ['snare'],
      sticking: false,
    });

    expect(abc).not.toMatch(/"[RL]"/);
    const bars = abc.split('\n').filter((line) => line.startsWith('|') && line.endsWith('|'));
    expect(bars[0]).not.toContain('"');
  });

  it('sticks flashcards too, starting on the right hand', () => {
    const abc = generateFlashcard({
      bpm: 60,
      groups: 1,
      mode: 'flashcard',
      drumIds: ['snare'],
      sticking: true,
    });

    const annotations = abc.match(/"[RL]"/g) ?? [];
    expect(annotations).toEqual(['"R"', '"L"', '"R"', '"L"']);
  });
});
