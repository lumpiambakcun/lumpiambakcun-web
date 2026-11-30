"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ManualOrderForm } from "@/components/admin/manual-order-form";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import type { OrderFormOptions } from "@/lib/admin-order-options";
import { wibDate } from "@/lib/format";

const title = "Tambah pesanan";

export function AddOrderDialog({ options }: { options: OrderFormOptions }) {
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState("");

  const handleOpenChange = (next: boolean) => {
    if (next) setToday(wibDate(new Date()));
    setOpen(next);
  };

  return (
    <>
      <Button onClick={() => handleOpenChange(true)} className="h-10 px-4">
        <Plus data-icon="inline-start" aria-hidden="true" />
        {title}
      </Button>
      <ResponsiveDialog open={open} onOpenChange={handleOpenChange} title={title}>
        <ManualOrderForm
          options={options}
          today={today}
          onCancel={() => setOpen(false)}
          onSaved={(code) => {
            setOpen(false);
            toast.success(`Pesanan ${code} disimpan.`);
          }}
        />
      </ResponsiveDialog>
    </>
  );
}
