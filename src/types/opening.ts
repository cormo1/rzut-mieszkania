export interface Opening {
  id: string;
  type: 'door' | 'window';
  wallId: string;
  positionOnWall: number; // 0-1 ratio along wall
  width: number;
}
