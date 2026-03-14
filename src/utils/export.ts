import type Konva from 'konva';

export function exportFloorPlan(
  stage: Konva.Stage,
  format: 'png' | 'jpeg' = 'png',
  pixelRatio: number = 2
) {
  const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
  const dataUrl = stage.toDataURL({ mimeType, pixelRatio });
  const link = document.createElement('a');
  link.download = `rzut-mieszkania.${format === 'jpeg' ? 'jpg' : 'png'}`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
