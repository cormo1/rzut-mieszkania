import { create } from 'zustand';
import type { Point } from '../types';
import { GRID_SIZE, MIN_ZOOM, MAX_ZOOM, ZOOM_STEP } from '../constants/grid';

interface ViewportState {
  zoom: number;
  panOffset: Point;
  gridSize: number;
  showGrid: boolean;
  snapToGrid: boolean;
  showDimensions: boolean;
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  setPanOffset: (offset: Point) => void;
  toggleGrid: () => void;
  toggleSnap: () => void;
  toggleDimensions: () => void;
}

export const useViewportStore = create<ViewportState>((set) => ({
  zoom: 1,
  panOffset: { x: 0, y: 0 },
  gridSize: GRID_SIZE,
  showGrid: true,
  snapToGrid: true,
  showDimensions: true,
  setZoom: (zoom) =>
    set({ zoom: Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom)) }),
  zoomIn: () =>
    set((s) => ({
      zoom: Math.min(MAX_ZOOM, s.zoom * ZOOM_STEP),
    })),
  zoomOut: () =>
    set((s) => ({
      zoom: Math.max(MIN_ZOOM, s.zoom / ZOOM_STEP),
    })),
  resetZoom: () => set({ zoom: 1, panOffset: { x: 0, y: 0 } }),
  setPanOffset: (offset) => set({ panOffset: offset }),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleSnap: () => set((s) => ({ snapToGrid: !s.snapToGrid })),
  toggleDimensions: () => set((s) => ({ showDimensions: !s.showDimensions })),
}));
