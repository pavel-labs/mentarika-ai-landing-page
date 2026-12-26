import type { InterviewerId } from '../../product';

// The interviewers' faces, drawn on a 96 x 96 field. They come from the app
// (apps/mobile/src/entities/interviewer/model/portraits.ts in the main repository) and keep their
// colours in both themes.
interface Portrait {
  backdrop: string;
  skin: string;
  skinShade: string;
  lips: string;
  hair: string;
  brows: string;
  clothes: string;
  collar: string;
  hairBackPath: string;
  hairFrontPath: string;
  collarPath: string;
  /** Frame colour; absent for someone who wears no glasses. */
  glasses?: string;
}

export const PORTRAITS: Readonly<Record<InterviewerId, Portrait>> = {
  'google-style': {
    backdrop: '#d3e4c2',
    skin: '#f0c7a4',
    skinShade: '#dba986',
    lips: '#a8574a',
    hair: '#5a3e2b',
    brows: '#4a3222',
    clothes: '#2f6a42',
    collar: '#f7f8f4',
    hairBackPath: 'M30 43 C27 24 36 15 49 15 C62 15 70 24 66 43 Z',
    hairFrontPath:
      'M31 40 C29 27 37 20 47 20 C51 20 54 21 57 23 C62 24 66 30 65 40 C64 35 62 32 59 31 C52 33 43 32 37 29 C34 31 32 35 31 40 Z',
    collarPath: 'M39 68 L48 78 L57 68 L61 71 L52 84 L48 80 L44 84 L35 71 Z',
  },
  'startup-cto': {
    backdrop: '#f5dcae',
    skin: '#a36a46',
    skinShade: '#875434',
    lips: '#7a3b30',
    hair: '#2a201c',
    brows: '#1e1613',
    clothes: '#51646e',
    collar: '#f2ebdd',
    hairBackPath:
      'M29 41 C23 37 24 28 30 25 C31 16 40 12 47 14 C54 10 63 13 65 20 C72 23 73 32 68 37 C69 39 68 41 66 42 Z',
    hairFrontPath:
      'M31 40 C31 34 33 30 38 29 C43 26 53 26 58 29 C63 30 65 34 65 40 C69 35 69 28 65 25 C61 18 53 16 47 18 C39 16 32 21 30 28 C28 33 29 37 31 40 Z',
    collarPath: 'M39 68 C41 80 55 80 57 68 L60 70 C60 86 36 86 36 70 Z',
  },
  'faang-strict': {
    backdrop: '#dcd4f0',
    skin: '#e9be9c',
    skinShade: '#d29d78',
    lips: '#9b5247',
    hair: '#9a9ea8',
    brows: '#73777f',
    clothes: '#37335a',
    collar: '#4c4778',
    hairBackPath: 'M30 44 C27 25 36 15 48 15 C60 15 69 25 66 44 Z',
    hairFrontPath:
      'M31 41 C29 26 38 18 49 18 C60 18 67 27 65 41 C64 36 63 33 61 30 C55 31 47 29 42 26 C39 30 33 33 31 41 Z',
    collarPath: 'M38.6 65 C42 68.4 54 68.4 57.4 65 L59.6 75 C54 80 42 80 36.4 75 Z',
    glasses: '#2b2745',
  },
};
