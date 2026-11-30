"use client";

import { FieldPrefix } from "@/components/admin/field-prefix";
import { fieldControlClass } from "@/components/shared/form-field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const MAX_DIGITS = 7;

type CurrencyFieldProps = {
  id: string;
  name: string;
  value: string;
  onChange: (digits: string) => void;
  invalid?: boolean;
  describedBy?: string;
};

export function CurrencyField({ id, name, value, onChange, invalid, describedBy }: CurrencyFieldProps) {
  const display = value ? Number(value).toLocaleString("id-ID") : "";

  return (
    <div className="flex">
      <input type="hidden" name={name} value={value} />
      <FieldPrefix>Rp</FieldPrefix>
      <Input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        placeholder="0"
        value={display}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, MAX_DIGITS))}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={cn(fieldControlClass, "rounded-l-none tabular-nums")}
      />
    </div>
  );
}
