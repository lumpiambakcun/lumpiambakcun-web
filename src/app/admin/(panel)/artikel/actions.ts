"use server";

import { deleteArticle, saveArticle, setArticleStatus } from "@/lib/admin-articles";
import { requireAdmin } from "@/lib/admin-auth";
import type { ArticleRow } from "@/lib/articles";
import type { CmsState } from "@/lib/cms";
import { purgeSiteCache } from "@/lib/purge-site-cache";

export async function saveArticleAction(formData: FormData): Promise<CmsState> {
  await requireAdmin();
  const result = await saveArticle(formData);
  if (result.ok) purgeSiteCache();
  return result;
}

export async function setArticleStatusAction(id: string, status: ArticleRow["status"]) {
  await requireAdmin();
  await setArticleStatus(id, status);
  purgeSiteCache();
}

export async function deleteArticleAction(id: string) {
  await requireAdmin();
  await deleteArticle(id);
  purgeSiteCache();
}
