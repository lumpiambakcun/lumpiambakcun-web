"use client";

import { CircleCheck, ExternalLink, LoaderCircle, MessageCircle, MoreHorizontal, Pencil, Trash2, XCircle } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { cancelOrder, deleteOrder, markPaid } from "@/app/admin/(panel)/actions";
import { EditOrderDialog } from "@/components/admin/edit-order-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { OrderFormOptions } from "@/lib/admin-order-options";
import type { ManualOrderValues } from "@/lib/manual-order-values";

type OrderRowActionsProps = {
  code: string;
  phone: string;
  canChangeStatus: boolean;
  manual?: { values: ManualOrderValues; options: OrderFormOptions; editable: boolean };
};

export function OrderRowActions({ code, phone, canChangeStatus, manual }: OrderRowActionsProps) {
  const [pending, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formDataFor = (orderCode: string) => {
    const formData = new FormData();
    formData.set("kode", orderCode);
    return formData;
  };

  const change = (action: (formData: FormData) => Promise<void>, message: string) => {
    startTransition(async () => {
      await action(formDataFor(code));
      toast.success(message);
    });
  };

  const remove = () => {
    startTransition(async () => {
      const deleted = await deleteOrder(formDataFor(code));
      if (deleted) toast.success(`Pesanan ${code} dihapus.`);
      else toast.error(`Pesanan ${code} belum bisa dihapus. Coba lagi.`);
    });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" disabled={pending} aria-label={`Aksi untuk pesanan ${code}`}>
            {pending ? <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <MoreHorizontal aria-hidden="true" />}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem asChild>
            <Link href={`/pesanan/${code}`} target="_blank">
              <ExternalLink aria-hidden="true" />
              Lihat detail
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" />
              Chat WhatsApp
            </a>
          </DropdownMenuItem>
          {manual?.editable && (
            <DropdownMenuItem onSelect={() => setEditing(true)}>
              <Pencil aria-hidden="true" />
              Edit pesanan
            </DropdownMenuItem>
          )}
          {canChangeStatus && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => change(markPaid, `Pesanan ${code} ditandai lunas.`)}>
                <CircleCheck aria-hidden="true" />
                Tandai lunas
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onSelect={() => setConfirmCancel(true)}>
                <XCircle aria-hidden="true" />
                Batalkan pesanan
              </DropdownMenuItem>
            </>
          )}
          {manual && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setConfirmDelete(true)}>
                <Trash2 aria-hidden="true" />
                Hapus pesanan
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {manual?.editable && <EditOrderDialog order={manual.values} options={manual.options} open={editing} onOpenChange={setEditing} />}
      <ConfirmDialog
        open={confirmCancel}
        onOpenChange={setConfirmCancel}
        title={`Batalkan pesanan ${code}?`}
        description="Status berubah menjadi Dibatalkan dan tidak bisa dikembalikan dari panel ini."
        confirmLabel="Batalkan pesanan"
        onConfirm={() => change(cancelOrder, `Pesanan ${code} dibatalkan.`)}
      />
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={`Hapus pesanan ${code}?`}
        description="Pesanan dihapus permanen dari daftar dan tidak bisa dikembalikan."
        confirmLabel="Hapus pesanan"
        onConfirm={remove}
      />
    </>
  );
}
