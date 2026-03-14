import { useFloorPlanStore } from '../../store/useFloorPlanStore';
import { FurnitureShape } from './FurnitureShape';

export function FurnitureLayer() {
  const furniture = useFloorPlanStore((s) => s.furniture);

  return (
    <>
      {furniture.map((item) => (
        <FurnitureShape key={item.id} item={item} />
      ))}
    </>
  );
}
