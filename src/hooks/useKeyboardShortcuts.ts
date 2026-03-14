import { useEffect } from 'react';
import { useFloorPlanStore, getTemporalStore } from '../store/useFloorPlanStore';
import { useToolStore } from '../store/useToolStore';
import type { ToolType } from '../constants/tools';

export function useKeyboardShortcuts() {
  const deleteSelected = useFloorPlanStore((s) => s.deleteSelected);
  const clearSelection = useFloorPlanStore((s) => s.clearSelection);
  const setTool = useToolStore((s) => s.setTool);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      const mod = e.metaKey || e.ctrlKey;

      if (mod && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        getTemporalStore().undo();
      }
      if (mod && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        getTemporalStore().redo();
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelected();
      }
      if (e.key === 'Escape') {
        clearSelection();
        setTool('select');
      }

      const shortcuts: Record<string, ToolType> = {
        v: 'select',
        w: 'wall',
        d: 'door',
        o: 'window',
        r: 'roomLabel',
        x: 'delete',
      };
      if (!mod && shortcuts[e.key.toLowerCase()]) {
        setTool(shortcuts[e.key.toLowerCase()]);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [deleteSelected, clearSelection, setTool]);
}
