import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { cacheTags } from "@/lib/cache-tags";

function isAuthorized(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return false;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  for (const tag of cacheTags) revalidateTag(tag, { expire: 0 });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
