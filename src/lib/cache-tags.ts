import { ARTICLES_TAG } from "@/lib/articles";
import { FAQS_TAG } from "@/lib/faqs";
import { PRODUCTS_TAG } from "@/lib/products";
import { SITE_SETTINGS_TAG } from "@/lib/site-settings";

export const cacheTags = [ARTICLES_TAG, FAQS_TAG, PRODUCTS_TAG, SITE_SETTINGS_TAG] as const;
