import { useRef, useState, useCallback, useEffect } from 'react';
import { Stage, Layer } from 'react-konva';
import type Konva from 'konva';
import { GridLayer } from './GridLayer';
import { WallLayer } from './WallLayer';
import { WallPreview } from './WallPreview';
import { OpeningLayer } from './OpeningLayer';
import { FurnitureLayer } from './FurnitureLayer';
import { RoomLabelLayer } from './RoomLabelLayer';
import { useFloorPlanStore } from '../../store/useFloorPlanStore';
import { useToolStore } from '../../store/useToolStore';
import { useViewportStore } from '../../store/useViewportStore';
import { snapToGrid, constrainAngle, findNearbyEndpoint, distance, nearestPointOnSegment } from '../../utils/geometry';
import { generateId } from '../../utils/id';
import { FURNITURE_TEMPLATES } from '../../constants/furniture';
import { MIN_ZOOM, MAX_ZOOM, ZOOM_STEP, SNAP_THRESHOLD } from '../../constants/grid';
import { stageRefHolder } from '../../store/stageRef';
import type { Point } from '../../types';

export function FloorPlanCanvas() {
  const stageRef = useRef<Konva.Stage>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 800, height: 600 });
  const [wallStart, setWallStart] = useState<Point | null>(null);
  const [cursorPos, setCursorPos] = useState<Point | null>(null);

  const { activeTool, wallColor, wallThickness } = useToolStore();
  const { zoom, panOffset, snapToGrid: snapEnabled, gridSize, setZoom, setPanOffset } = useViewportStore();
  const { addWall, addOpening, addFurniture, addRoomLabel, clearSelection, walls } = useFloorPlanStore();

  // Expose stage ref for export
  useEffect(() => {
    stageRefHolder.current = stageRef.current;
    return () => { stageRefHolder.current = null; };
  });

  // Resize
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setSize({ width, height });
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Get world position from stage pointer
  const getWorldPos = useCallback((): Point | null => {
    const stage = stageRef.current;
    if (!stage) return null;
    const pointer = stage.getPointerPosition();
    if (!pointer) return null;
    return {
      x: (pointer.x - panOffset.x) / zoom,
      y: (pointer.y - panOffset.y) / zoom,
    };
  }, [zoom, panOffset]);

  // Get all wall endpoints for snapping
  const getWallEndpoints = useCallback((): Point[] => {
    const eps: Point[] = [];
    for (const w of walls) {
      eps.push(w.start, w.end);
    }
    return eps;
  }, [walls]);

  // Handle click on stage
  const handleClick = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      // Ignore if clicking on a shape (not the stage background)
      if (e.target !== e.currentTarget) return;

      let pos = getWorldPos();
      if (!pos) return;

      if (activeTool === 'select') {
        clearSelection();
        return;
      }

      if (activeTool === 'wall') {
        // Snap to grid
        if (snapEnabled) pos = snapToGrid(pos, gridSize);

        // Snap to existing endpoints
        const nearby = findNearbyEndpoint(pos, getWallEndpoints(), SNAP_THRESHOLD);
        if (nearby) pos = nearby;

        if (!wallStart) {
          setWallStart(pos);
        } else {
          // Constrain angle
          let endPos = constrainAngle(wallStart, pos);
          if (snapEnabled) endPos = snapToGrid(endPos, gridSize);
          const nearbyEnd = findNearbyEndpoint(endPos, getWallEndpoints(), SNAP_THRESHOLD);
          if (nearbyEnd) endPos = nearbyEnd;

          if (distance(wallStart, endPos) > 5) {
            addWall({
              id: generateId(),
              start: wallStart,
              end: endPos,
              thickness: wallThickness,
              color: wallColor,
            });
            setWallStart(endPos); // Chain drawing
          }
        }
        return;
      }

      if (activeTool === 'door' || activeTool === 'window') {
        if (snapEnabled) pos = snapToGrid(pos, gridSize);
        // Find nearest wall
        let bestWall = null;
        let bestDist = Infinity;
        let bestT = 0;
        for (const w of walls) {
          const nearest = nearestPointOnSegment(pos, w.start, w.end);
          const d = distance(pos, nearest);
          if (d < bestDist && d < 30) {
            bestDist = d;
            bestWall = w;
            const wallLen = distance(w.start, w.end);
            bestT = wallLen > 0 ? distance(w.start, nearest) / wallLen : 0.5;
          }
        }
        if (bestWall) {
          addOpening({
            id: generateId(),
            type: activeTool,
            wallId: bestWall.id,
            positionOnWall: Math.max(0.1, Math.min(0.9, bestT)),
            width: activeTool === 'door' ? 80 : 100,
          });
        }
        return;
      }

      if (activeTool === 'roomLabel') {
        if (snapEnabled) pos = snapToGrid(pos, gridSize);
        addRoomLabel({
          id: generateId(),
          x: pos.x,
          y: pos.y,
          text: 'Pokój',
          fontSize: 16,
        });
        return;
      }
    },
    [activeTool, wallStart, getWorldPos, snapEnabled, gridSize, getWallEndpoints, addWall, wallThickness, wallColor, clearSelection, walls, addOpening, addRoomLabel]
  );

  // Handle mouse move for wall preview
  const handleMouseMove = useCallback(() => {
    if (activeTool === 'wall' && wallStart) {
      let pos = getWorldPos();
      if (!pos) return;
      if (snapEnabled) pos = snapToGrid(pos, gridSize);
      pos = constrainAngle(wallStart, pos);
      if (snapEnabled) pos = snapToGrid(pos, gridSize);
      const nearby = findNearbyEndpoint(pos, getWallEndpoints(), SNAP_THRESHOLD);
      if (nearby) pos = nearby;
      setCursorPos(pos);
    }
  }, [activeTool, wallStart, getWorldPos, snapEnabled, gridSize, getWallEndpoints]);

  // Cancel wall on right-click or escape
  const handleContextMenu = useCallback(
    (e: Konva.KonvaEventObject<PointerEvent>) => {
      e.evt.preventDefault();
      if (wallStart) {
        setWallStart(null);
        setCursorPos(null);
      }
    },
    [wallStart]
  );

  // Double-click to end wall chain
  const handleDblClick = useCallback(() => {
    if (activeTool === 'wall' && wallStart) {
      setWallStart(null);
      setCursorPos(null);
    }
  }, [activeTool, wallStart]);

  // Wheel zoom
  const handleWheel = useCallback(
    (e: Konva.KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();
      const stage = stageRef.current;
      if (!stage) return;
      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const newZoom =
        direction > 0
          ? Math.min(MAX_ZOOM, zoom * ZOOM_STEP)
          : Math.max(MIN_ZOOM, zoom / ZOOM_STEP);

      const mousePointTo = {
        x: (pointer.x - panOffset.x) / zoom,
        y: (pointer.y - panOffset.y) / zoom,
      };

      setPanOffset({
        x: pointer.x - mousePointTo.x * newZoom,
        y: pointer.y - mousePointTo.y * newZoom,
      });
      setZoom(newZoom);
    },
    [zoom, panOffset, setZoom, setPanOffset]
  );

  // Drag-drop furniture from sidebar
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const templateId = e.dataTransfer.getData('furniture-template');
      if (!templateId) return;

      const template = FURNITURE_TEMPLATES.find((t) => t.id === templateId);
      if (!template) return;

      const stage = stageRef.current;
      if (!stage) return;

      stage.setPointersPositions(e);
      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      let pos: Point = {
        x: (pointer.x - panOffset.x) / zoom,
        y: (pointer.y - panOffset.y) / zoom,
      };
      if (snapEnabled) pos = snapToGrid(pos, gridSize);

      addFurniture({
        id: generateId(),
        templateId,
        x: pos.x - template.width / 2,
        y: pos.y - template.height / 2,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
      });
    },
    [zoom, panOffset, snapEnabled, gridSize, addFurniture]
  );

  // Reset wall drawing when tool changes
  useEffect(() => {
    if (activeTool !== 'wall') {
      setWallStart(null);
      setCursorPos(null);
    }
  }, [activeTool]);

  // Cursor style
  const cursorMap: Record<string, string> = {
    select: 'default',
    wall: 'crosshair',
    door: 'crosshair',
    window: 'crosshair',
    delete: 'pointer',
    roomLabel: 'text',
  };

  return (
    <div
      ref={containerRef}
      className="flex-1 bg-white overflow-hidden"
      style={{ cursor: cursorMap[activeTool] || 'default' }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <Stage
        ref={stageRef}
        width={size.width}
        height={size.height}
        scaleX={zoom}
        scaleY={zoom}
        x={panOffset.x}
        y={panOffset.y}
        draggable={activeTool === 'select'}
        onDragEnd={() => {
          const stage = stageRef.current;
          if (stage) {
            setPanOffset({ x: stage.x(), y: stage.y() });
          }
        }}
        onClick={handleClick}
        onTap={handleClick as any}
        onMouseMove={handleMouseMove}
        onContextMenu={handleContextMenu}
        onDblClick={handleDblClick}
        onWheel={handleWheel}
      >
        <Layer>
          <GridLayer width={size.width} height={size.height} />
        </Layer>
        <Layer>
          <WallLayer />
          <OpeningLayer />
          {wallStart && cursorPos && (
            <WallPreview start={wallStart} end={cursorPos} />
          )}
        </Layer>
        <Layer>
          <FurnitureLayer />
          <RoomLabelLayer />
        </Layer>
      </Stage>
    </div>
  );
}
