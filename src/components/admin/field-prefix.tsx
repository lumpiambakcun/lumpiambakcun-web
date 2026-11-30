export function FieldPrefix({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid h-(--control-h) shrink-0 place-items-center rounded-l-(--control-radius) border border-r-0 border-border bg-muted px-3.5 text-sm font-semibold text-ink"
    >
      {children}
    </span>
  );
}
