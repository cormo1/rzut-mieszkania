import { Text } from 'react-konva';
import type { Point } from '../../types';
import { midpoint, angle, distance } from '../../utils/geometry';
import { PIXELS_PER_METER } from '../../constants/grid';

interface Props {
  start: Point;
  end: Point;
  thickness: number;
}

export function DimensionLabel({ start, end, thickness }: Props) {
  const mid = midpoint(start, end);
  const ang = angle(start, end);
  const lengthPx = distance(start, end);

  if (lengthPx < 20) return null;

  const meters = lengthPx / PIXELS_PER_METER;
  const label = meters >= 1 ? `${meters.toFixed(2)} m` : `${Math.round(meters * 100)} cm`;

  // Offset perpendicular to wall
  const offset = thickness / 2 + 12;
  const perpX = -Math.sin(ang) * offset;
  const perpY = Math.cos(ang) * offset;

  // Flip text rotation so it's always readable
  let rotation = (ang * 180) / Math.PI;
  if (rotation > 90 || rotation < -90) {
    rotation += 180;
  }

  return (
    <Text
      x={mid.x + perpX}
      y={mid.y + perpY}
      text={label}
      fontSize={11}
      fill="#666"
      rotation={rotation}
      offsetX={label.length * 3}
      offsetY={6}
      listening={false}
    />
  );
}
