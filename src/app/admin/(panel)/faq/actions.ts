"use server";

import { requireAdmin } from "@/lib/admin-auth";
import { deleteFaq, reorderFaqs, saveFaq } from "@/lib/admin-faqs";
import type { CmsState } from "@/lib/cms";
import { purgeSiteCache } from "@/lib/purge-site-cache";

export async function saveFaqAction(formData: FormData): Promise<CmsState> {
  await requireAdmin();
  const result = await saveFaq(formData);
  if (result.ok) purgeSiteCache();
  return result;
}

export async function deleteFaqAction(id: string) {
  await requireAdmin();
  await deleteFaq(id);
  purgeSiteCache();
}

export async function reorderFaqAction(ids: string[]) {
  await requireAdmin();
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string")) return;
  await reorderFaqs(ids);
  purgeSiteCache();
}
