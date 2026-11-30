import { wibDate, wibTime } from "@/lib/format";
import type { Order } from "@/lib/orders";

export type ManualOrderStatus = "paid" | "pending";

export type ManualOrderValues = {
  code: string;
  productId: string;
  quantity: number;
  name: string;
  phone: string;
  date: string;
  time: string;
  method: string;
  status: ManualOrderStatus;
  note: string;
  deliveryFee: number;
};

type OrderIdentity = Pick<Order, "source" | "status">;

export const isManualOrder = (order: OrderIdentity) => order.source === "manual";

export const isEditableOrder = (order: OrderIdentity) => isManualOrder(order) && (order.status === "pending" || order.status === "paid");

export function toManualOrderValues(order: Order): ManualOrderValues {
  const pickupAt = new Date(order.pickup_at);
  return {
    code: order.code,
    productId: order.product_id,
    quantity: order.quantity,
    name: order.customer_name,
    phone: order.customer_phone,
    date: wibDate(pickupAt),
    time: wibTime(pickupAt),
    method: order.payment_method,
    status: order.status === "paid" ? "paid" : "pending",
    note: order.notes ?? "",
    deliveryFee: order.delivery_fee,
  };
}
