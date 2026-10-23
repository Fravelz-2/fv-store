import { Badge } from "@/components/ui/badge";
import {
  ORDER_STATUS_BADGE_VARIANT,
  ORDER_STATUS_LABELS,
} from "@/lib/orders/status";
import type { StoreOrderStatus } from "@/types/order";

export function OrderStatusBadge({ status }: { status: StoreOrderStatus }) {
  return (
    <Badge variant={ORDER_STATUS_BADGE_VARIANT[status]}>
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  );
}
