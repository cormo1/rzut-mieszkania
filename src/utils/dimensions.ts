import type { Point } from '../types';
import { PIXELS_PER_METER } from '../constants/grid';
import { distance } from './geometry';

export function formatDimension(start: Point, end: Point): string {
  const lengthPx = distance(start, end);
  const meters = lengthPx / PIXELS_PER_METER;
  if (meters < 1) {
    return `${Math.round(meters * 100)} cm`;
  }
  return `${meters.toFixed(2)} m`;
}

export function wallLengthMeters(start: Point, end: Point): number {
  return distance(start, end) / PIXELS_PER_METER;
}
