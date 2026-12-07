"use server";

import { requireAdmin } from "@/lib/admin-auth";
import { saveHeader } from "@/lib/admin-site-settings";
import type { CmsState } from "@/lib/cms";
import { purgeSiteCache } from "@/lib/purge-site-cache";

export async function saveHeaderAction(formData: FormData): Promise<CmsState> {
  await requireAdmin();
  const result = await saveHeader(formData);
  if (result.ok) purgeSiteCache();
  return result;
}
