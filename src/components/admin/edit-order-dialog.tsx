"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ManualOrderForm } from "@/components/admin/manual-order-form";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import type { OrderFormOptions } from "@/lib/admin-order-options";
import { wibDate } from "@/lib/format";
import type { ManualOrderValues } from "@/lib/manual-order-values";

type EditOrderDialogProps = {
  order: ManualOrderValues;
  options: OrderFormOptions;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function EditOrderBody({ order, options, onClose }: { order: ManualOrderValues; options: OrderFormOptions; onClose: () => void }) {
  const [today] = useState(() => wibDate(new Date()));

  return (
    <ManualOrderForm
      options={options}
      order={order}
      today={today}
      onCancel={onClose}
      onSaved={(code) => {
        onClose();
        toast.success(`Pesanan ${code} diperbarui.`);
      }}
    />
  );
}

export function EditOrderDialog({ order, options, open, onOpenChange }: EditOrderDialogProps) {
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Edit pesanan">
      <EditOrderBody order={order} options={options} onClose={() => onOpenChange(false)} />
    </ResponsiveDialog>
  );
}
