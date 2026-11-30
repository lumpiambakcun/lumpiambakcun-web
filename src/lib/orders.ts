import "server-only";
import { randomInt } from "node:crypto";
import { type MidtransNotification, type OrderStatus, getTransactionStatus, mapStatus } from "@/lib/midtrans";
import { createAdminClient } from "@/lib/supabase/admin";

export type Order = {
  id: string;
  code: string;
  product_id: string;
  product_name: string;
  variant: string;
  unit: string;
  unit_price: number;
  quantity: number;
  total: number;
  delivery_fee: number;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  pickup_at: string;
  notes: string | null;
  payment_method: string;
  status: OrderStatus;
  payment_type: string | null;
  snap_token: string | null;
  paid_at: string | null;
  source: "online" | "manual";
  created_at: string;
};

export type NewOrder = Omit<Order, "id" | "code" | "status" | "payment_type" | "snap_token" | "paid_at" | "source" | "delivery_fee" | "created_at"> &
  Partial<Pick<Order, "status" | "paid_at" | "source" | "delivery_fee">>;

const codePattern = /^LMC-[A-Z2-9]{10}$/;

export function isOrderCode(code: string) {
  return codePattern.test(code);
}

const codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateOrderCode() {
  return `LMC-${Array.from({ length: 10 }, () => codeAlphabet[randomInt(codeAlphabet.length)]).join("")}`;
}

export async function insertOrder(row: NewOrder) {
  const supabase = createAdminClient();
  for (let attempt = 0; attempt < 3; attempt++) {
    const code = generateOrderCode();
    const { error } = await supabase.from("orders").insert({ ...row, code });
    if (!error) return code;
    if (error.code !== "23505" || attempt === 2) {
      console.error("insertOrder: gagal menyimpan pesanan", error);
      return null;
    }
  }
  return null;
}

export async function getOrderByCode(code: string) {
  const { data } = await createAdminClient().from("orders").select("*").eq("code", code).maybeSingle<Order>();
  return data;
}

export async function applyPaymentStatus(order: Order, notification: Pick<MidtransNotification, "transaction_status" | "fraud_status" | "payment_type">) {
  const status = mapStatus(notification);
  if (!status || order.status === "paid" || (status === order.status && !notification.payment_type)) return order;
  const now = new Date().toISOString();
  const { data } = await createAdminClient()
    .from("orders")
    .update({
      status,
      payment_type: notification.payment_type ?? order.payment_type,
      paid_at: status === "paid" ? now : null,
      updated_at: now,
    })
    .eq("id", order.id)
    .neq("status", "paid")
    .select("*")
    .maybeSingle<Order>();
  return data ?? order;
}

export async function syncOrderStatus(order: Order) {
  if (order.status !== "pending") return order;
  const remote = await getTransactionStatus(order.code).catch(() => null);
  return remote && remote.order_id === order.code ? applyPaymentStatus(order, remote) : order;
}
