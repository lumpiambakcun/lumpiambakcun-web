"use client";

import { useState } from "react";
import { FieldPrefix } from "@/components/admin/field-prefix";
import { fieldControlClass } from "@/components/shared/form-field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const toNational = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("62") ? digits.slice(2) : digits.replace(/^0/, "");
};

type PhoneFieldProps = {
  id: string;
  name: string;
  initialValue?: string;
  invalid?: boolean;
  describedBy?: string;
};

export function PhoneField({ id, name, initialValue = "", invalid, describedBy }: PhoneFieldProps) {
  const [national, setNational] = useState(() => toNational(initialValue));

  return (
    <div className="flex">
      <input type="hidden" name={name} value={national ? `62${national}` : ""} />
      <FieldPrefix>+62</FieldPrefix>
      <Input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="off"
        placeholder="8xx-xxxx-xxxx"
        value={national}
        onChange={(event) => setNational(toNational(event.target.value).slice(0, 12))}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={cn(fieldControlClass, "rounded-l-none")}
      />
    </div>
  );
}
