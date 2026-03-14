import { useState } from 'react';
import { FURNITURE_TEMPLATES, CATEGORY_LABELS } from '../../constants/furniture';
import type { FurnitureCategory } from '../../types';

const CATEGORIES: FurnitureCategory[] = ['bedroom', 'living', 'kitchen', 'bathroom', 'dining', 'office'];

export function RightSidebar() {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggle = (cat: string) =>
    setCollapsed((prev) => ({ ...prev, [cat]: !prev[cat] }));

  return (
    <div className="w-64 bg-gray-50 border-l border-gray-200 overflow-y-auto select-none">
      <div className="p-3 border-b border-gray-200">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Meble i wyposażenie
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Przeciągnij na plan
        </p>
      </div>

      {CATEGORIES.map((cat) => {
        const items = FURNITURE_TEMPLATES.filter((t) => t.category === cat);
        const isCollapsed = collapsed[cat];

        return (
          <div key={cat} className="border-b border-gray-100">
            <button
              className="w-full flex items-center justify-between p-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => toggle(cat)}
            >
              {CATEGORY_LABELS[cat]}
              <span className="text-xs text-gray-400">
                {isCollapsed ? '▸' : '▾'}
              </span>
            </button>
            {!isCollapsed && (
              <div className="px-3 pb-3 grid grid-cols-2 gap-1.5">
                {items.map((template) => (
                  <div
                    key={template.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('furniture-template', template.id);
                      e.dataTransfer.effectAllowed = 'copy';
                    }}
                    className="flex flex-col items-center p-2 bg-white border border-gray-200 rounded-lg cursor-grab hover:border-blue-300 hover:shadow-sm transition-all active:cursor-grabbing"
                  >
                    <div
                      className="bg-gray-100 rounded mb-1 flex items-center justify-center"
                      style={{
                        width: Math.min(50, template.width * 0.4),
                        height: Math.min(40, template.height * 0.4),
                        minWidth: 30,
                        minHeight: 20,
                      }}
                    >
                      <span className="text-xs text-gray-400">
                        {Math.round(template.width / 100 * 100) / 100}×{Math.round(template.height / 100 * 100) / 100}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-600 text-center leading-tight">
                      {template.namePl}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
