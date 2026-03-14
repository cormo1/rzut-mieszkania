import { Line } from 'react-konva';
import type { Point } from '../../types';
import { useToolStore } from '../../store/useToolStore';

interface Props {
  start: Point;
  end: Point;
}

export function WallPreview({ start, end }: Props) {
  const { wallColor, wallThickness } = useToolStore();

  return (
    <Line
      points={[start.x, start.y, end.x, end.y]}
      stroke={wallColor}
      strokeWidth={wallThickness}
      lineCap="square"
      opacity={0.5}
      dash={[10, 5]}
      listening={false}
    />
  );
}
