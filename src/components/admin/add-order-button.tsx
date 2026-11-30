import { AddOrderDialog } from "@/components/admin/add-order-dialog";
import { getOrderFormOptions } from "@/lib/admin-order-options";

export async function AddOrderButton() {
  return <AddOrderDialog options={await getOrderFormOptions()} />;
}
