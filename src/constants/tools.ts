export type ToolType = 'select' | 'wall' | 'door' | 'window' | 'delete' | 'roomLabel';

export const TOOLS: { id: ToolType; label: string; shortcut: string }[] = [
  { id: 'select', label: 'Zaznacz', shortcut: 'V' },
  { id: 'wall', label: 'Ściana', shortcut: 'W' },
  { id: 'door', label: 'Drzwi', shortcut: 'D' },
  { id: 'window', label: 'Okno', shortcut: 'O' },
  { id: 'roomLabel', label: 'Pokój', shortcut: 'R' },
  { id: 'delete', label: 'Usuń', shortcut: 'X' },
];
