export type FurnitureCategory =
  | 'bedroom'
  | 'living'
  | 'kitchen'
  | 'bathroom'
  | 'dining'
  | 'office';

export interface FurnitureTemplate {
  id: string;
  name: string;
  namePl: string;
  category: FurnitureCategory;
  width: number;
  height: number;
}

export interface FurnitureInstance {
  id: string;
  templateId: string;
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
}
