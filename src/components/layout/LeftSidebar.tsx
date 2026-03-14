import { useToolStore } from '../../store/useToolStore';
import { TOOLS } from '../../constants/tools';
import type { ToolType } from '../../constants/tools';

const TOOL_ICONS: Record<ToolType, string> = {
  select: '⊹',
  wall: '▬',
  door: '🚪',
  window: '▢',
  roomLabel: 'Aa',
  delete: '✕',
};

export function LeftSidebar() {
  const { activeTool, setTool, wallColor, setWallColor, wallThickness, setWallThickness } = useToolStore();

  return (
    <div className="w-56 bg-gray-50 border-r border-gray-200 flex flex-col select-none">
      <div className="p-3 border-b border-gray-200">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Narzędzia
        </h2>
        <div className="grid grid-cols-3 gap-1.5">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              className={`flex flex-col items-center justify-center p-2 rounded-lg text-xs transition-colors ${
                activeTool === tool.id
                  ? 'bg-blue-100 text-blue-700 ring-1 ring-blue-300'
                  : 'hover:bg-gray-200 text-gray-700'
              }`}
              onClick={() => setTool(tool.id)}
              title={`${tool.label} (${tool.shortcut})`}
            >
              <span className="text-lg leading-none mb-0.5">{TOOL_ICONS[tool.id]}</span>
              <span>{tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Wall settings */}
      {(activeTool === 'wall') && (
        <div className="p-3 border-b border-gray-200">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Ustawienia ściany
          </h3>
          <label className="flex items-center gap-2 mb-2 text-xs text-gray-600">
            Kolor
            <input
              type="color"
              value={wallColor}
              onChange={(e) => setWallColor(e.target.value)}
              className="w-6 h-6 border-0 rounded cursor-pointer"
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-gray-600">
            Grubość
            <input
              type="range"
              min={5}
              max={30}
              value={wallThickness}
              onChange={(e) => setWallThickness(Number(e.target.value))}
              className="flex-1"
            />
            <span className="w-8 text-right">{wallThickness}</span>
          </label>
        </div>
      )}

      {/* Instructions */}
      <div className="p-3 text-xs text-gray-400 space-y-1">
        <p className="font-medium text-gray-500">Skróty klawiszowe:</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">V</kbd> Zaznacz</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">W</kbd> Ściana</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">D</kbd> Drzwi</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">O</kbd> Okno</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">R</kbd> Pokój</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">X</kbd> Usuń</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">Esc</kbd> Anuluj</p>
        <p><kbd className="bg-gray-200 px-1 rounded text-gray-600">Ctrl+Z</kbd> Cofnij</p>
        <p className="mt-2 text-gray-400">Scroll = zoom, przeciągnij (tryb zaznaczania) = przesuń</p>
        <p>Podwójne kliknięcie meble = obróć 90°</p>
        <p>PPM = zakończ rysowanie ściany</p>
      </div>
    </div>
  );
}
