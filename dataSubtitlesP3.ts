import type { SubtitleLine, SubtitleTuple } from './types';
import { P3_PART_A } from './dataSubtitlesP3A';
import { P3_PART_B } from './dataSubtitlesP3B';
import { P3_PART_C } from './dataSubtitlesP3C';
import { P3_PART_D } from './dataSubtitlesP3D';

function parseTimecode(tc: string): number {
  const parts = tc.split(':').map(Number);
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

function getP3Segment(sec: number): string {
  if (sec < 206) return 'La silla azul';
  if (sec < 297) return 'Presentación';
  if (sec < 551) return 'Una de cuatro / Letra a letra';
  if (sec < 1016) return 'La pista musical';
  if (sec < 1266) return 'Palabras cruzadas';
  if (sec < 1495) return '¿Dónde están?';
  if (sec < 2655) return 'El Rosco';
  return 'Celebración del bote';
}

const ALL_TUPLES: SubtitleTuple[] = [
  ...P3_PART_A,
  ...P3_PART_B,
  ...P3_PART_C,
  ...P3_PART_D,
];

export const SUBTITLES_P3: SubtitleLine[] = ALL_TUPLES.map((t, idx) => {
  const startSec = parseTimecode(t[1]);
  const nextStart = idx < ALL_TUPLES.length - 1 ? parseTimecode(ALL_TUPLES[idx + 1][1]) : startSec + 5;
  const rawEnd = nextStart > startSec ? nextStart : startSec + 2;
  const endSec = Math.min(rawEnd, startSec + 10);
  return {
    id: `p3-sub-${String(t[0]).padStart(4, '0')}`,
    index: t[0],
    timecode: t[1],
    startSec,
    endSec: Math.max(startSec + 1, endSec),
    es: t[2],
    hy: t[3],
    segment: getP3Segment(startSec),
    unclear: Boolean(t[4]),
    notes: [],
  };
});
