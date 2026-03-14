import { create } from 'zustand';
import { temporal, type TemporalState } from 'zundo';
import type { Wall, FurnitureInstance, Opening, RoomLabel } from '../types';
import type { StoreApi } from 'zustand';

interface FloorPlanData {
  walls: Wall[];
  furniture: FurnitureInstance[];
  openings: Opening[];
  roomLabels: RoomLabel[];
}

interface FloorPlanState extends FloorPlanData {
  selectedIds: string[];

  addWall: (wall: Wall) => void;
  updateWall: (id: string, partial: Partial<Wall>) => void;
  removeWall: (id: string) => void;

  addFurniture: (item: FurnitureInstance) => void;
  updateFurniture: (id: string, partial: Partial<FurnitureInstance>) => void;
  removeFurniture: (id: string) => void;

  addOpening: (opening: Opening) => void;
  removeOpening: (id: string) => void;

  addRoomLabel: (label: RoomLabel) => void;
  updateRoomLabel: (id: string, partial: Partial<RoomLabel>) => void;
  removeRoomLabel: (id: string) => void;

  setSelectedIds: (ids: string[]) => void;
  clearSelection: () => void;
  deleteSelected: () => void;
}

export const useFloorPlanStore = create<FloorPlanState>()(
  temporal(
    (set, get) => ({
      walls: [] as Wall[],
      furniture: [] as FurnitureInstance[],
      openings: [] as Opening[],
      roomLabels: [] as RoomLabel[],
      selectedIds: [] as string[],

      addWall: (wall: Wall) => set((s) => ({ walls: [...s.walls, wall] })),
      updateWall: (id: string, partial: Partial<Wall>) =>
        set((s) => ({
          walls: s.walls.map((w) => (w.id === id ? { ...w, ...partial } : w)),
        })),
      removeWall: (id: string) =>
        set((s) => ({
          walls: s.walls.filter((w) => w.id !== id),
          openings: s.openings.filter((o) => o.wallId !== id),
        })),

      addFurniture: (item: FurnitureInstance) =>
        set((s) => ({ furniture: [...s.furniture, item] })),
      updateFurniture: (id: string, partial: Partial<FurnitureInstance>) =>
        set((s) => ({
          furniture: s.furniture.map((f) =>
            f.id === id ? { ...f, ...partial } : f
          ),
        })),
      removeFurniture: (id: string) =>
        set((s) => ({ furniture: s.furniture.filter((f) => f.id !== id) })),

      addOpening: (opening: Opening) =>
        set((s) => ({ openings: [...s.openings, opening] })),
      removeOpening: (id: string) =>
        set((s) => ({ openings: s.openings.filter((o) => o.id !== id) })),

      addRoomLabel: (label: RoomLabel) =>
        set((s) => ({ roomLabels: [...s.roomLabels, label] })),
      updateRoomLabel: (id: string, partial: Partial<RoomLabel>) =>
        set((s) => ({
          roomLabels: s.roomLabels.map((l) =>
            l.id === id ? { ...l, ...partial } : l
          ),
        })),
      removeRoomLabel: (id: string) =>
        set((s) => ({ roomLabels: s.roomLabels.filter((l) => l.id !== id) })),

      setSelectedIds: (ids: string[]) => set({ selectedIds: ids }),
      clearSelection: () => set({ selectedIds: [] }),
      deleteSelected: () =>
        set((s) => ({
          walls: s.walls.filter((w) => !s.selectedIds.includes(w.id)),
          furniture: s.furniture.filter(
            (f) => !s.selectedIds.includes(f.id)
          ),
          openings: s.openings.filter(
            (o) => !s.selectedIds.includes(o.id)
          ),
          roomLabels: s.roomLabels.filter(
            (l) => !s.selectedIds.includes(l.id)
          ),
          selectedIds: [],
        })),
    }),
    {
      partialize: (state): FloorPlanData => ({
        walls: state.walls,
        furniture: state.furniture,
        openings: state.openings,
        roomLabels: state.roomLabels,
      }),
      limit: 50,
    }
  )
);

// Helper to access temporal store
export function getTemporalStore(): TemporalState<FloorPlanData> {
  return (useFloorPlanStore as any).temporal.getState();
}
