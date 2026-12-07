import { revalidatePath, updateTag } from "next/cache";
import { cacheTags } from "@/lib/cache-tags";

export function purgeSiteCache() {
  for (const tag of cacheTags) updateTag(tag);
  revalidatePath("/", "layout");
}
