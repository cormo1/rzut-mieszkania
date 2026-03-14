import { useViewportStore } from '../../store/useViewportStore';
import { getTemporalStore } from '../../store/useFloorPlanStore';
import { stageRefHolder } from '../../store/stageRef';
import { exportFloorPlan } from '../../utils/export';

export function TopBar() {
  const { zoom, zoomIn, zoomOut, resetZoom, showGrid, toggleGrid, snapToGrid, toggleSnap, showDimensions, toggleDimensions } = useViewportStore();

  return (
    <div className="h-12 bg-gray-800 text-white flex items-center px-4 gap-3 select-none">
      <div className="font-bold text-lg tracking-tight mr-4">
        Rzut Mieszkania
      </div>

      <div className="h-6 w-px bg-gray-600" />

      <button
        className="px-2 py-1 rounded hover:bg-gray-700 text-sm"
        onClick={() => getTemporalStore().undo()}
        title="Cofnij (Ctrl+Z)"
      >
        ↶ Cofnij
      </button>
      <button
        className="px-2 py-1 rounded hover:bg-gray-700 text-sm"
        onClick={() => getTemporalStore().redo()}
        title="Ponów (Ctrl+Y)"
      >
        ↷ Ponów
      </button>

      <div className="h-6 w-px bg-gray-600" />

      <button className="px-2 py-1 rounded hover:bg-gray-700 text-sm" onClick={zoomOut} title="Oddal">
        −
      </button>
      <span className="text-sm w-14 text-center">{Math.round(zoom * 100)}%</span>
      <button className="px-2 py-1 rounded hover:bg-gray-700 text-sm" onClick={zoomIn} title="Przybliż">
        +
      </button>
      <button className="px-2 py-1 rounded hover:bg-gray-700 text-xs" onClick={resetZoom}>
        Reset
      </button>

      <div className="h-6 w-px bg-gray-600" />

      <button
        className={`px-2 py-1 rounded text-xs ${showGrid ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
        onClick={toggleGrid}
      >
        Siatka
      </button>
      <button
        className={`px-2 py-1 rounded text-xs ${snapToGrid ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
        onClick={toggleSnap}
      >
        Przyciągaj
      </button>
      <button
        className={`px-2 py-1 rounded text-xs ${showDimensions ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
        onClick={toggleDimensions}
      >
        Wymiary
      </button>

      <div className="flex-1" />

      <button
        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-sm font-medium"
        onClick={() => {
          if (stageRefHolder.current) {
            exportFloorPlan(stageRefHolder.current, 'png');
          }
        }}
      >
        Eksportuj PNG
      </button>
      <button
        className="px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded text-sm font-medium"
        onClick={() => {
          if (stageRefHolder.current) {
            exportFloorPlan(stageRefHolder.current, 'jpeg');
          }
        }}
      >
        Eksportuj JPG
      </button>
    </div>
  );
}
