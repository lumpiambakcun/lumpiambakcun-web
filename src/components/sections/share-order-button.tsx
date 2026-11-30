"use client";

import { Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTransientState } from "@/hooks/use-transient-state";
import { getOrderUrl } from "@/lib/order-url";
import { cn } from "@/lib/utils";

type ShareOrderButtonProps = {
  code: string;
  title: string;
  className?: string;
};

type ShareState = "idle" | "copied" | "failed";

const labels: Record<ShareState, string> = {
  idle: "Bagikan",
  copied: "Tautan disalin",
  failed: "Gagal membagikan",
};

export function ShareOrderButton({ code, title, className }: ShareOrderButtonProps) {
  const [state, flash] = useTransientState<ShareState>("idle");

  const share = async () => {
    const url = getOrderUrl(code);
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      flash("copied");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      flash("failed");
    }
  };

  const Icon = state === "copied" ? Check : Share2;

  return (
    <Button type="button" variant="outline" size="lg" onClick={share} className={cn("h-10 bg-white px-5 text-sm", className)}>
      <Icon data-icon="inline-start" aria-hidden="true" />
      <span aria-live="polite">{labels[state]}</span>
    </Button>
  );
}
