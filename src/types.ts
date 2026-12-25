export interface Drum {
  id: string;
  label: string;
  abc: string;
}

export type Mode = 'sheet' | 'flashcard';

export interface Settings {
  bpm: number;
  groups: number;
  mode: Mode;
  drumIds: string[];
  sticking: boolean;
}

export interface DrumKit {
  id: string;
  label: string;
}
