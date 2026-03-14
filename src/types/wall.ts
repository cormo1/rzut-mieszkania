import type { Point } from './geometry';

export interface Wall {
  id: string;
  start: Point;
  end: Point;
  thickness: number;
  color: string;
}
