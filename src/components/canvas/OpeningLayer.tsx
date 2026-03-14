import { Group, Line, Arc, Rect } from 'react-konva';
import { useFloorPlanStore } from '../../store/useFloorPlanStore';
import { useToolStore } from '../../store/useToolStore';
import { angle } from '../../utils/geometry';

export function OpeningLayer() {
  const openings = useFloorPlanStore((s) => s.openings);
  const walls = useFloorPlanStore((s) => s.walls);
  const selectedIds = useFloorPlanStore((s) => s.selectedIds);
  const setSelectedIds = useFloorPlanStore((s) => s.setSelectedIds);
  const removeOpening = useFloorPlanStore((s) => s.removeOpening);
  const activeTool = useToolStore((s) => s.activeTool);

  return (
    <>
      {openings.map((opening) => {
        const wall = walls.find((w) => w.id === opening.wallId);
        if (!wall) return null;

        const wallAngle = (angle(wall.start, wall.end) * 180) / Math.PI;
        const dx = wall.end.x - wall.start.x;
        const dy = wall.end.y - wall.start.y;
        const ox = wall.start.x + dx * opening.positionOnWall;
        const oy = wall.start.y + dy * opening.positionOnWall;
        const isSelected = selectedIds.includes(opening.id);
        const halfWidth = opening.width / 2;

        if (opening.type === 'door') {
          return (
            <Group
              key={opening.id}
              x={ox}
              y={oy}
              rotation={wallAngle}
              onClick={() => {
                if (activeTool === 'select') setSelectedIds([opening.id]);
                else if (activeTool === 'delete') removeOpening(opening.id);
              }}
            >
              {/* Clear wall area */}
              <Rect
                x={-halfWidth}
                y={-wall.thickness / 2 - 1}
                width={opening.width}
                height={wall.thickness + 2}
                fill="white"
              />
              {/* Door swing arc */}
              <Arc
                x={-halfWidth}
                y={0}
                innerRadius={0}
                outerRadius={opening.width}
                angle={90}
                rotation={-90}
                fill="transparent"
                stroke={isSelected ? '#2563eb' : '#666'}
                strokeWidth={1}
                dash={[4, 4]}
              />
              {/* Door line */}
              <Line
                points={[-halfWidth, 0, -halfWidth, -opening.width]}
                stroke={isSelected ? '#2563eb' : '#333'}
                strokeWidth={2}
              />
              {/* Door frame lines */}
              <Line
                points={[-halfWidth, -wall.thickness / 2, -halfWidth, wall.thickness / 2]}
                stroke={isSelected ? '#2563eb' : '#333'}
                strokeWidth={2}
              />
              <Line
                points={[halfWidth, -wall.thickness / 2, halfWidth, wall.thickness / 2]}
                stroke={isSelected ? '#2563eb' : '#333'}
                strokeWidth={2}
              />
            </Group>
          );
        }

        // Window
        return (
          <Group
            key={opening.id}
            x={ox}
            y={oy}
            rotation={wallAngle}
            onClick={() => {
              if (activeTool === 'select') setSelectedIds([opening.id]);
              else if (activeTool === 'delete') removeOpening(opening.id);
            }}
          >
            {/* Clear wall area */}
            <Rect
              x={-halfWidth}
              y={-wall.thickness / 2 - 1}
              width={opening.width}
              height={wall.thickness + 2}
              fill="white"
            />
            {/* Window triple line */}
            <Line
              points={[-halfWidth, -wall.thickness / 4, halfWidth, -wall.thickness / 4]}
              stroke={isSelected ? '#2563eb' : '#333'}
              strokeWidth={1.5}
            />
            <Line
              points={[-halfWidth, 0, halfWidth, 0]}
              stroke={isSelected ? '#2563eb' : '#333'}
              strokeWidth={1.5}
            />
            <Line
              points={[-halfWidth, wall.thickness / 4, halfWidth, wall.thickness / 4]}
              stroke={isSelected ? '#2563eb' : '#333'}
              strokeWidth={1.5}
            />
            {/* Frame */}
            <Line
              points={[-halfWidth, -wall.thickness / 2, -halfWidth, wall.thickness / 2]}
              stroke={isSelected ? '#2563eb' : '#333'}
              strokeWidth={2}
            />
            <Line
              points={[halfWidth, -wall.thickness / 2, halfWidth, wall.thickness / 2]}
              stroke={isSelected ? '#2563eb' : '#333'}
              strokeWidth={2}
            />
          </Group>
        );
      })}
    </>
  );
}
