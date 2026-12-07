import { CircleCheck, CircleX, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const LOW_STOCK = 5;

export function StockBadge({ stock, unit }: { stock: number; unit: string }) {
  if (stock === 0)
    return (
      <Badge tone="danger">
        <CircleX /> Tükendi
      </Badge>
    );
  if (stock < LOW_STOCK)
    return (
      <Badge tone="warning">
        <TriangleAlert /> Son {stock} {unit}
      </Badge>
    );
  return (
    <Badge tone="success">
      <CircleCheck /> {stock} {unit} stokta
    </Badge>
  );
}
