"use server";

import { requireAdmin } from "@/lib/admin-auth";
import { createManualOrder, deleteManualOrder, setManualOrderStatus, updateManualOrder, type ManualOrderState } from "@/lib/admin-orders";
import { purgeSiteCache } from "@/lib/purge-site-cache";

export async function addManualOrder(formData: FormData): Promise<ManualOrderState> {
  await requireAdmin();
  const result = await createManualOrder(formData);
  if (result.code) purgeSiteCache();
  return result;
}

export async function editManualOrder(formData: FormData): Promise<ManualOrderState> {
  await requireAdmin();
  const result = await updateManualOrder(formData);
  if (result.code) purgeSiteCache();
  return result;
}

export async function deleteOrder(formData: FormData): Promise<boolean> {
  await requireAdmin();
  const deleted = await deleteManualOrder(String(formData.get("kode")));
  if (deleted) purgeSiteCache();
  return deleted;
}

export async function markPaid(formData: FormData) {
  await requireAdmin();
  await setManualOrderStatus(String(formData.get("kode")), "paid");
  purgeSiteCache();
}

export async function cancelOrder(formData: FormData) {
  await requireAdmin();
  await setManualOrderStatus(String(formData.get("kode")), "cancelled");
  purgeSiteCache();
}
