"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";
import { createManualOrder, deleteManualOrder, setManualOrderStatus, updateManualOrder, type ManualOrderState } from "@/lib/admin-orders";

export async function addManualOrder(formData: FormData): Promise<ManualOrderState> {
  await requireAdmin();
  const result = await createManualOrder(formData);
  if (result.code) revalidatePath("/admin");
  return result;
}

export async function editManualOrder(formData: FormData): Promise<ManualOrderState> {
  await requireAdmin();
  const result = await updateManualOrder(formData);
  if (result.code) revalidatePath("/admin");
  return result;
}

export async function deleteOrder(formData: FormData): Promise<boolean> {
  await requireAdmin();
  const deleted = await deleteManualOrder(String(formData.get("kode")));
  if (deleted) revalidatePath("/admin");
  return deleted;
}

export async function markPaid(formData: FormData) {
  await requireAdmin();
  await setManualOrderStatus(String(formData.get("kode")), "paid");
  revalidatePath("/admin");
}

export async function cancelOrder(formData: FormData) {
  await requireAdmin();
  await setManualOrderStatus(String(formData.get("kode")), "cancelled");
  revalidatePath("/admin");
}
