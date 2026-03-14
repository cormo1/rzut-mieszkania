import { create } from 'zustand';
import type { ToolType } from '../constants/tools';
import { DEFAULT_WALL_COLOR, DEFAULT_WALL_THICKNESS } from '../constants/grid';

interface ToolState {
  activeTool: ToolType;
  wallColor: string;
  wallThickness: number;
  setTool: (tool: ToolType) => void;
  setWallColor: (color: string) => void;
  setWallThickness: (thickness: number) => void;
}

export const useToolStore = create<ToolState>((set) => ({
  activeTool: 'select',
  wallColor: DEFAULT_WALL_COLOR,
  wallThickness: DEFAULT_WALL_THICKNESS,
  setTool: (tool) => set({ activeTool: tool }),
  setWallColor: (color) => set({ wallColor: color }),
  setWallThickness: (thickness) => set({ wallThickness: thickness }),
}));
