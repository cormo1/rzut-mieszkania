import { Text } from 'react-konva';
import { useFloorPlanStore } from '../../store/useFloorPlanStore';
import { useToolStore } from '../../store/useToolStore';
import { useViewportStore } from '../../store/useViewportStore';
import { snapToGrid } from '../../utils/geometry';
import type Konva from 'konva';

export function RoomLabelLayer() {
  const roomLabels = useFloorPlanStore((s) => s.roomLabels);
  const updateRoomLabel = useFloorPlanStore((s) => s.updateRoomLabel);
  const removeRoomLabel = useFloorPlanStore((s) => s.removeRoomLabel);
  const selectedIds = useFloorPlanStore((s) => s.selectedIds);
  const setSelectedIds = useFloorPlanStore((s) => s.setSelectedIds);
  const activeTool = useToolStore((s) => s.activeTool);
  const snapEnabled = useViewportStore((s) => s.snapToGrid);
  const gridSize = useViewportStore((s) => s.gridSize);

  return (
    <>
      {roomLabels.map((label) => {
        const isSelected = selectedIds.includes(label.id);
        return (
          <Text
            key={label.id}
            x={label.x}
            y={label.y}
            text={label.text}
            fontSize={label.fontSize}
            fill={isSelected ? '#2563eb' : '#555'}
            fontStyle="bold"
            draggable={activeTool === 'select'}
            onDragEnd={(e: Konva.KonvaEventObject<DragEvent>) => {
              const node = e.target;
              let pos = { x: node.x(), y: node.y() };
              if (snapEnabled) pos = snapToGrid(pos, gridSize);
              node.position(pos);
              updateRoomLabel(label.id, pos);
            }}
            onClick={() => {
              if (activeTool === 'select') setSelectedIds([label.id]);
              else if (activeTool === 'delete') removeRoomLabel(label.id);
            }}
            onTap={() => {
              if (activeTool === 'select') setSelectedIds([label.id]);
              else if (activeTool === 'delete') removeRoomLabel(label.id);
            }}
          />
        );
      })}
    </>
  );
}
