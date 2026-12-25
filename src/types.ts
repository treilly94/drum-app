export interface Drum {
  id: string;
  label: string;
  abc: string;
}

export type Mode = 'sheet' | 'flashcard';

export interface Settings {
  bpm: number;
  bars: number;
  mode: Mode;
  drumIds: string[];
  sticking: boolean;
  cardSeconds: number;
}

export interface DrumKit {
  id: string;
  label: string;
}
