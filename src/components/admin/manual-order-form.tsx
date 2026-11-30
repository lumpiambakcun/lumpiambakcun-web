"use client";

import { CalendarClock, Package, StickyNote, Truck, UserRound, Wallet } from "lucide-react";
import { useState, useTransition } from "react";
import { addManualOrder, editManualOrder } from "@/app/admin/(panel)/actions";
import { ChoiceChips } from "@/components/admin/choice-chips";
import { CurrencyField } from "@/components/admin/currency-field";
import { DialogForm, FormMessage, dialogFooterClass } from "@/components/admin/dialog-form";
import { FormSection } from "@/components/admin/form-section";
import { PhoneField } from "@/components/admin/phone-field";
import { PickupPicker } from "@/components/admin/pickup-picker";
import { ProductPicker } from "@/components/admin/product-picker";
import { QuantityStepper } from "@/components/admin/quantity-stepper";
import { FormField, fieldControlClass, fieldTextareaClass } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { OrderFormOptions } from "@/lib/admin-order-options";
import type { ManualOrderState } from "@/lib/admin-orders";
import { formatRupiah } from "@/lib/currency";
import type { ManualOrderValues } from "@/lib/manual-order-values";

type ManualOrderFormProps = {
  options: OrderFormOptions;
  order?: ManualOrderValues;
  today: string;
  onSaved: (code: string) => void;
  onCancel: () => void;
};

const statusOptions = [
  { value: "paid", label: "Lunas" },
  { value: "pending", label: "Belum bayar" },
];

export function ManualOrderForm({ options, order, today, onSaved, onCancel }: ManualOrderFormProps) {
  const { products, methods, hours } = options;
  const [state, setState] = useState<ManualOrderState>({});
  const [pending, startTransition] = useTransition();
  const [productId, setProductId] = useState(order?.productId ?? "");
  const [quantity, setQuantity] = useState(order?.quantity ?? 1);
  const [method, setMethod] = useState(order?.method ?? methods[0].value);
  const [status, setStatus] = useState<string>(order?.status ?? "paid");
  const [deliveryFee, setDeliveryFee] = useState(order?.deliveryFee ? String(order.deliveryFee) : "");
  const [noteOpen, setNoteOpen] = useState(Boolean(order?.note));
  const { errors = {} } = state;
  const invalid = (field: string) => (errors[field] ? { "aria-invalid": true as const, "aria-describedby": `${field}-error` } : {});

  const selected = products.find((product) => product.value === productId);
  const fee = Number(deliveryFee);
  const total = selected ? selected.price * quantity + fee : 0;
  const submit = order ? editManualOrder : addManualOrder;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await submit(data);
      if (result.code) onSaved(result.code);
      else setState(result);
    });
  };

  return (
    <DialogForm
      onSubmit={handleSubmit}
      className="grid-cols-1 gap-y-4 sm:grid-cols-1"
      footerClassName={dialogFooterClass}
      footer={
        <>
          <FormMessage>{state.message}</FormMessage>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div aria-live="polite" className="flex flex-col gap-0.5">
              <span className="text-xs leading-[1.2] text-ink-muted">
                {selected ? `${quantity} × ${formatRupiah(selected.price)}${fee > 0 ? ` + ongkir ${formatRupiah(fee)}` : ""}` : "Pilih produk"}
              </span>
              <span className="text-xl leading-[1.1] font-bold text-ink tabular-nums">{formatRupiah(total)}</span>
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onCancel} disabled={pending} className="h-10 flex-1 bg-white px-4 sm:flex-none">
                Batal
              </Button>
              <Button type="submit" loading={pending} className="h-10 flex-1 px-5 sm:flex-none">
                {order ? "Simpan perubahan" : "Simpan pesanan"}
              </Button>
            </div>
          </div>
        </>
      }
    >
      {order && <input type="hidden" name="kode" value={order.code} />}
      <FormSection icon={Package} title="Produk" error={errors.produk ?? errors.jumlah} errorId={errors.produk ? "produk-error" : "jumlah-error"}>
        <ProductPicker products={products} value={productId} onChange={setProductId} name="produk" />
        <QuantityStepper
          id="jumlah"
          name="jumlah"
          label={selected ? `Jumlah ${selected.unit}` : "Jumlah"}
          value={quantity}
          onChange={setQuantity}
          invalid={Boolean(errors.jumlah)}
          describedBy={errors.jumlah ? "jumlah-error" : undefined}
        />
      </FormSection>

      <FormSection icon={UserRound} title="Pemesan">
        <div className="grid gap-x-3 gap-y-3 sm:grid-cols-2">
          <FormField id="nama" label="Nama pemesan" error={errors.nama} tone="admin">
            <Input id="nama" name="nama" autoComplete="off" defaultValue={order?.name} className={fieldControlClass} {...invalid("nama")} />
          </FormField>
          <FormField id="whatsapp" label="Nomor WhatsApp" error={errors.whatsapp} tone="admin">
            <PhoneField id="whatsapp" name="whatsapp" initialValue={order?.phone} invalid={Boolean(errors.whatsapp)} describedBy={errors.whatsapp ? "whatsapp-error" : undefined} />
          </FormField>
        </div>
      </FormSection>

      <FormSection icon={CalendarClock} title="Ambil" error={errors.tanggal ?? errors.jam} errorId={errors.tanggal ? "tanggal-error" : "jam-error"}>
        <PickupPicker today={today} hours={hours} initialDate={order?.date} initialTime={order?.time} />
      </FormSection>

      <FormSection icon={Truck} title="Pengiriman" error={errors.ongkir} errorId="ongkir-error">
        <FormField id="ongkir" label="Ongkir (kosongkan bila diambil sendiri)" tone="admin">
          <CurrencyField id="ongkir" name="ongkir" value={deliveryFee} onChange={setDeliveryFee} invalid={Boolean(errors.ongkir)} describedBy={errors.ongkir ? "ongkir-error" : undefined} />
        </FormField>
      </FormSection>

      <FormSection icon={Wallet} title="Pembayaran" error={errors.metode ?? errors.status} errorId={errors.metode ? "metode-error" : "status-error"}>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <ChoiceChips label="Metode bayar" name="metode" value={method} onChange={setMethod} options={methods} className="w-auto" />
          <ChoiceChips label="Status pembayaran" name="status" value={status} onChange={setStatus} options={statusOptions} className="w-auto" />
        </div>
      </FormSection>

      <FormSection icon={StickyNote} title="Catatan" error={errors.catatan} errorId="catatan-error">
        {noteOpen ? (
          <textarea
            id="catatan"
            name="catatan"
            aria-label="Catatan"
            maxLength={200}
            rows={2}
            autoFocus
            defaultValue={order?.note}
            placeholder="Contoh: tanpa cabai, dibungkus terpisah"
            className={fieldTextareaClass}
            {...invalid("catatan")}
          />
        ) : (
          <Button type="button" variant="ghost" onClick={() => setNoteOpen(true)} className="h-9 w-fit px-2 font-semibold text-brand hover:text-brand">
            + Tambah catatan
          </Button>
        )}
      </FormSection>
    </DialogForm>
  );
}
