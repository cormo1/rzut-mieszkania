import { Line, Circle } from 'react-konva';
import { useFloorPlanStore } from '../../store/useFloorPlanStore';
import { useToolStore } from '../../store/useToolStore';
import { pointsEqual } from '../../utils/geometry';
import { DimensionLabel } from './DimensionLabel';
import { useViewportStore } from '../../store/useViewportStore';
import type { Point } from '../../types';

export function WallLayer() {
  const walls = useFloorPlanStore((s) => s.walls);
  const selectedIds = useFloorPlanStore((s) => s.selectedIds);
  const setSelectedIds = useFloorPlanStore((s) => s.setSelectedIds);
  const removeWall = useFloorPlanStore((s) => s.removeWall);
  const activeTool = useToolStore((s) => s.activeTool);
  const showDimensions = useViewportStore((s) => s.showDimensions);

  // Collect unique joints
  const joints: Point[] = [];
  for (const wall of walls) {
    const addJoint = (p: Point) => {
      if (!joints.some((j) => pointsEqual(j, p))) {
        joints.push(p);
      }
    };
    addJoint(wall.start);
    addJoint(wall.end);
  }

  // Only show joints that connect multiple walls
  const multiJoints = joints.filter((j) => {
    let count = 0;
    for (const w of walls) {
      if (pointsEqual(w.start, j) || pointsEqual(w.end, j)) count++;
    }
    return count > 1;
  });

  return (
    <>
      {walls.map((wall) => {
        const isSelected = selectedIds.includes(wall.id);
        return (
          <Line
            key={wall.id}
            points={[wall.start.x, wall.start.y, wall.end.x, wall.end.y]}
            stroke={isSelected ? '#2563eb' : wall.color}
            strokeWidth={wall.thickness}
            lineCap="square"
            hitStrokeWidth={Math.max(wall.thickness, 20)}
            onClick={() => {
              if (activeTool === 'select') {
                setSelectedIds([wall.id]);
              } else if (activeTool === 'delete') {
                removeWall(wall.id);
              }
            }}
            onTap={() => {
              if (activeTool === 'select') {
                setSelectedIds([wall.id]);
              } else if (activeTool === 'delete') {
                removeWall(wall.id);
              }
            }}
          />
        );
      })}
      {multiJoints.map((j, i) => {
        const thickness = walls.find(
          (w) => pointsEqual(w.start, j) || pointsEqual(w.end, j)
        )?.thickness ?? 15;
        return (
          <Circle
            key={`joint-${i}`}
            x={j.x}
            y={j.y}
            radius={thickness / 2}
            fill={walls.find(
              (w) => pointsEqual(w.start, j) || pointsEqual(w.end, j)
            )?.color ?? '#333'}
            listening={false}
          />
        );
      })}
      {showDimensions &&
        walls.map((wall) => (
          <DimensionLabel
            key={`dim-${wall.id}`}
            start={wall.start}
            end={wall.end}
            thickness={wall.thickness}
          />
        ))}
    </>
  );
}
