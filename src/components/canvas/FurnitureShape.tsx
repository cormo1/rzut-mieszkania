import { Group, Rect, Circle, Line, Text } from 'react-konva';
import type { FurnitureInstance } from '../../types';
import { FURNITURE_TEMPLATES } from '../../constants/furniture';
import { useFloorPlanStore } from '../../store/useFloorPlanStore';
import { useToolStore } from '../../store/useToolStore';
import { useViewportStore } from '../../store/useViewportStore';
import { snapToGrid } from '../../utils/geometry';
import type Konva from 'konva';

interface Props {
  item: FurnitureInstance;
}

function renderFurnitureContent(templateId: string, w: number, h: number) {
  switch (templateId) {
    case 'bed-single':
    case 'bed-double':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#e8d5b7" stroke="#999" strokeWidth={1} cornerRadius={3} />
          <Rect x={w * 0.05} y={h * 0.05} width={w * 0.9} height={h * 0.15} fill="#d4c4a8" stroke="#aaa" strokeWidth={0.5} cornerRadius={2} />
        </>
      );
    case 'sofa':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#8ba4c4" stroke="#666" strokeWidth={1} cornerRadius={5} />
          <Rect x={3} y={h * 0.55} width={w - 6} height={h * 0.4} fill="#7994b4" stroke="#666" strokeWidth={0.5} cornerRadius={3} />
        </>
      );
    case 'armchair':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#8ba4c4" stroke="#666" strokeWidth={1} cornerRadius={8} />
          <Rect x={w * 0.15} y={h * 0.5} width={w * 0.7} height={h * 0.4} fill="#7994b4" stroke="#666" strokeWidth={0.5} cornerRadius={4} />
        </>
      );
    case 'bathtub':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#d4e6f1" stroke="#888" strokeWidth={1.5} cornerRadius={[20, 20, 5, 5]} />
          <Rect x={4} y={4} width={w - 8} height={h - 8} fill="#eaf2f8" stroke="#aaa" strokeWidth={0.5} cornerRadius={[16, 16, 3, 3]} />
        </>
      );
    case 'shower':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#d4e6f1" stroke="#888" strokeWidth={1.5} />
          <Circle x={w / 2} y={h / 2} radius={Math.min(w, h) * 0.3} fill="#eaf2f8" stroke="#aaa" strokeWidth={0.5} />
        </>
      );
    case 'toilet':
      return (
        <>
          <Rect x={w * 0.1} y={0} width={w * 0.8} height={h * 0.3} fill="#f0f0f0" stroke="#888" strokeWidth={1} cornerRadius={2} />
          <Circle x={w / 2} y={h * 0.65} radius={w * 0.4} fill="#f5f5f5" stroke="#888" strokeWidth={1} />
        </>
      );
    case 'bathroom-sink':
    case 'kitchen-sink':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#e8e8e8" stroke="#888" strokeWidth={1} cornerRadius={5} />
          <Circle x={w / 2} y={h / 2} radius={Math.min(w, h) * 0.25} fill="#d0d0d0" stroke="#999" strokeWidth={0.5} />
        </>
      );
    case 'stove':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#333" stroke="#222" strokeWidth={1} />
          <Circle x={w * 0.3} y={h * 0.3} radius={8} fill="transparent" stroke="#666" strokeWidth={1.5} />
          <Circle x={w * 0.7} y={h * 0.3} radius={8} fill="transparent" stroke="#666" strokeWidth={1.5} />
          <Circle x={w * 0.3} y={h * 0.7} radius={8} fill="transparent" stroke="#666" strokeWidth={1.5} />
          <Circle x={w * 0.7} y={h * 0.7} radius={8} fill="transparent" stroke="#666" strokeWidth={1.5} />
        </>
      );
    case 'fridge':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#e0e0e0" stroke="#888" strokeWidth={1} cornerRadius={2} />
          <Line points={[3, h * 0.35, w - 3, h * 0.35]} stroke="#bbb" strokeWidth={1} />
          <Rect x={w - 8} y={h * 0.1} width={3} height={h * 0.15} fill="#bbb" cornerRadius={1} />
          <Rect x={w - 8} y={h * 0.45} width={3} height={h * 0.15} fill="#bbb" cornerRadius={1} />
        </>
      );
    case 'washing-machine':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#e8e8e8" stroke="#888" strokeWidth={1} cornerRadius={3} />
          <Circle x={w / 2} y={h * 0.55} radius={Math.min(w, h) * 0.3} fill="#d0d0d0" stroke="#999" strokeWidth={1} />
          <Rect x={5} y={3} width={w - 10} height={h * 0.15} fill="#ccc" stroke="#999" strokeWidth={0.5} />
        </>
      );
    case 'dining-table-round':
      return (
        <>
          <Circle x={w / 2} y={h / 2} radius={w / 2} fill="#d4a574" stroke="#8B6914" strokeWidth={1.5} />
        </>
      );
    case 'chair':
    case 'office-chair':
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#c4a882" stroke="#8B6914" strokeWidth={1} cornerRadius={3} />
          <Rect x={2} y={0} width={w - 4} height={h * 0.2} fill="#b09872" stroke="#8B6914" strokeWidth={0.5} />
        </>
      );
    default:
      // Generic rectangle for remaining items
      return (
        <>
          <Rect x={0} y={0} width={w} height={h} fill="#ddd" stroke="#888" strokeWidth={1} cornerRadius={2} />
        </>
      );
  }
}

export function FurnitureShape({ item }: Props) {
  const template = FURNITURE_TEMPLATES.find((t) => t.id === item.templateId);
  const updateFurniture = useFloorPlanStore((s) => s.updateFurniture);
  const removeFurniture = useFloorPlanStore((s) => s.removeFurniture);
  const selectedIds = useFloorPlanStore((s) => s.selectedIds);
  const setSelectedIds = useFloorPlanStore((s) => s.setSelectedIds);
  const activeTool = useToolStore((s) => s.activeTool);
  const snapEnabled = useViewportStore((s) => s.snapToGrid);
  const gridSize = useViewportStore((s) => s.gridSize);

  if (!template) return null;

  const w = template.width * item.scaleX;
  const h = template.height * item.scaleY;
  const isSelected = selectedIds.includes(item.id);

  return (
    <Group
      x={item.x}
      y={item.y}
      rotation={item.rotation}
      draggable={activeTool === 'select'}
      onDragEnd={(e: Konva.KonvaEventObject<DragEvent>) => {
        const node = e.target;
        let pos = { x: node.x(), y: node.y() };
        if (snapEnabled) pos = snapToGrid(pos, gridSize);
        node.position(pos);
        updateFurniture(item.id, pos);
      }}
      onClick={() => {
        if (activeTool === 'select') setSelectedIds([item.id]);
        else if (activeTool === 'delete') removeFurniture(item.id);
      }}
      onTap={() => {
        if (activeTool === 'select') setSelectedIds([item.id]);
        else if (activeTool === 'delete') removeFurniture(item.id);
      }}
      onDblClick={() => {
        updateFurniture(item.id, { rotation: (item.rotation + 90) % 360 });
      }}
    >
      {isSelected && (
        <Rect
          x={-3}
          y={-3}
          width={w + 6}
          height={h + 6}
          stroke="#2563eb"
          strokeWidth={2}
          dash={[4, 4]}
          listening={false}
        />
      )}
      {renderFurnitureContent(item.templateId, w, h)}
      <Text
        x={0}
        y={h + 3}
        text={template.namePl}
        fontSize={9}
        fill="#888"
        width={w}
        align="center"
        listening={false}
      />
    </Group>
  );
}
