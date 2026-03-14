import type Konva from 'konva';

// Simple shared ref for the Konva stage, used for export
export const stageRefHolder: { current: Konva.Stage | null } = { current: null };
