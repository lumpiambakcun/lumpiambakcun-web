export function getOrderUrl(code: string) {
  return new URL(`/pesanan/${code}`, window.location.origin).toString();
}
