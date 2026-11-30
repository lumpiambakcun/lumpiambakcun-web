import "server-only";
import type { ProductOption } from "@/components/admin/product-picker";
import type { SelectOption } from "@/components/shared/select-field";
import { manualPaymentMethods } from "@/content/checkout";
import { parseRupiah } from "@/lib/currency";
import { listProducts } from "@/lib/products";
import { getContact } from "@/lib/site-settings";

export type OrderFormOptions = {
  products: readonly ProductOption[];
  methods: readonly SelectOption[];
  hours: { opens: string; closes: string };
};

const methods = manualPaymentMethods.map(({ id, label }) => ({ value: id, label }));

export async function getOrderFormOptions(): Promise<OrderFormOptions> {
  const [productList, { hours }] = await Promise.all([listProducts(), getContact()]);
  const products = productList.flatMap(({ id, card, pack }) =>
    card.price ? [{ value: id, name: `${card.name} ${card.variant}`, price: parseRupiah(card.price), unit: pack.unit, pcs: pack.pcs, image: card.image.src }] : [],
  );
  return { products, methods, hours };
}
