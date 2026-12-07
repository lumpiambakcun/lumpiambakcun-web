"use server";

import { requireAdmin } from "@/lib/admin-auth";
import { saveFooter } from "@/lib/admin-site-settings";
import type { CmsState } from "@/lib/cms";
import { purgeSiteCache } from "@/lib/purge-site-cache";

export async function saveFooterAction(formData: FormData): Promise<CmsState> {
  await requireAdmin();
  const result = await saveFooter(formData);
  if (result.ok) purgeSiteCache();
  return result;
}
