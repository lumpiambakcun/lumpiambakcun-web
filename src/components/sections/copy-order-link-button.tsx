"use client";

import { Check, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTransientState } from "@/hooks/use-transient-state";
import { getOrderUrl } from "@/lib/order-url";
import { cn } from "@/lib/utils";

type CopyState = "idle" | "copied" | "failed";

const labels: Record<CopyState, string> = {
  idle: "Salin tautan",
  copied: "Tautan disalin",
  failed: "Gagal menyalin",
};

export function CopyOrderLinkButton({ code, className }: { code: string; className?: string }) {
  const [state, flash] = useTransientState<CopyState>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getOrderUrl(code));
      flash("copied");
    } catch {
      flash("failed");
    }
  };

  const Icon = state === "copied" ? Check : Link2;

  return (
    <Button type="button" variant="outline" size="lg" onClick={copy} className={cn("h-10 bg-white px-5 text-sm", className)}>
      <Icon data-icon="inline-start" aria-hidden="true" />
      <span aria-live="polite">{labels[state]}</span>
    </Button>
  );
}
