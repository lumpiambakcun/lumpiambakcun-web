"use server";

import { requireAdmin } from "@/lib/admin-auth";
import { deleteProduct, saveProduct, setProductActive } from "@/lib/admin-products";
import type { CmsState } from "@/lib/cms";
import { purgeSiteCache } from "@/lib/purge-site-cache";

export async function saveProductAction(formData: FormData): Promise<CmsState> {
  await requireAdmin();
  const result = await saveProduct(formData);
  if (result.ok) purgeSiteCache();
  return result;
}

export async function deleteProductAction(id: string) {
  await requireAdmin();
  await deleteProduct(id);
  purgeSiteCache();
}

export async function setProductActiveAction(id: string, active: boolean) {
  await requireAdmin();
  await setProductActive(id, active);
  purgeSiteCache();
}
