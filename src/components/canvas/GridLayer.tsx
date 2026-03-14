import { Line } from 'react-konva';
import { useViewportStore } from '../../store/useViewportStore';

interface Props {
  width: number;
  height: number;
}

export function GridLayer({ width, height }: Props) {
  const { showGrid, gridSize, zoom, panOffset } = useViewportStore();

  if (!showGrid) return null;

  const lines = [];
  const step = gridSize;

  // Calculate visible area in world coordinates
  const startX = Math.floor(-panOffset.x / zoom / step) * step - step;
  const startY = Math.floor(-panOffset.y / zoom / step) * step - step;
  const endX = startX + width / zoom + step * 2;
  const endY = startY + height / zoom + step * 2;

  for (let x = startX; x <= endX; x += step) {
    const isMajor = x % (step * 5) === 0;
    lines.push(
      <Line
        key={`v-${x}`}
        points={[x, startY, x, endY]}
        stroke={isMajor ? '#ccc' : '#e8e8e8'}
        strokeWidth={isMajor ? 0.5 : 0.3}
        listening={false}
      />
    );
  }

  for (let y = startY; y <= endY; y += step) {
    const isMajor = y % (step * 5) === 0;
    lines.push(
      <Line
        key={`h-${y}`}
        points={[startX, y, endX, y]}
        stroke={isMajor ? '#ccc' : '#e8e8e8'}
        strokeWidth={isMajor ? 0.5 : 0.3}
        listening={false}
      />
    );
  }

  return <>{lines}</>;
}
