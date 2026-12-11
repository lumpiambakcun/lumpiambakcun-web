import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { cn } from "@/lib/utils";

export type ShareLink = {
  id: string;
  label: string;
  href: string;
  external: boolean;
  highlighted?: boolean;
  icon: { kind: "component"; Icon: ComponentType<{ className?: string }> } | { kind: "image"; src: string; width: number; height: number };
};

const linkClass =
  "group flex min-h-16 items-center gap-3 rounded-panel border-2 px-4 py-3 transition duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function ShareLinkButton({ link }: { link: ShareLink }) {
  const { label, href, external, highlighted, icon } = link;
  const className = cn(
    linkClass,
    highlighted ? "border-highlight bg-highlight text-ink" : "border-white bg-white text-ink hover:border-highlight",
  );
  const content = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center">
        {icon.kind === "component" ? (
          <icon.Icon className="size-6" />
        ) : (
          <Image src={icon.src} alt="" width={icon.width * 4} height={icon.height * 4} className="max-h-8 max-w-8 rounded-lg object-contain" />
        )}
      </span>
      <span className="flex-1 text-center font-heading text-xl leading-[1.12] font-bold">{label}</span>
      <span aria-hidden="true" className="size-10 shrink-0" />
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
