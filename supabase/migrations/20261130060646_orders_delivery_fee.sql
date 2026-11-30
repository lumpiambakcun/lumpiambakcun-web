alter table public.orders
  add column delivery_fee integer not null default 0 check (delivery_fee >= 0);
