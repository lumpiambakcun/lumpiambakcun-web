import Image from "next/image";
import { SocialIcon } from "@/components/icons/social-icon";
import { ShareLinkButton, type ShareLink } from "@/components/sections/share-link-button";
import type { FooterSettings } from "@/lib/site-settings-schema";
import { socialLabels } from "@/lib/site-settings-schema";

type ShareProfileProps = {
  logoUrl: string;
  heading: string;
  description: string;
  links: readonly ShareLink[];
  social: FooterSettings["social"];
  copyright: string;
};

export function ShareProfile({ logoUrl, heading, description, links, social, copyright }: ShareProfileProps) {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden bg-brand-deep text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/brand/pattern.webp')] bg-cover bg-center opacity-[0.05]"
      />
      <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col items-center gap-8 px-4 pt-12 pb-10 md:pt-16">
        <header className="flex flex-col items-center gap-4 text-center">
          <Image src={logoUrl} alt="" width={500} height={458} priority className="h-28 w-auto object-contain" />
          <h1 className="font-heading text-3xl leading-[1.1] font-bold text-cream">{heading}</h1>
          <p className="max-w-[340px] text-[15px] leading-[1.4] font-semibold text-cream/90">{description}</p>
        </header>
        <ul className="flex w-full flex-col gap-3">
          {links.map((link) => (
            <li key={link.id}>
              <ShareLinkButton link={link} />
            </li>
          ))}
        </ul>
        <footer className="mt-auto flex flex-col items-center gap-4 pt-4">
          {social.length > 0 && (
            <ul className="flex items-center gap-3">
              {social.map(({ platform, url }) => (
                <li key={`${platform}-${url}`}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialLabels[platform]}
                    className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-highlight text-highlight transition-colors hover:bg-highlight hover:text-ink motion-reduce:transition-none"
                  >
                    <SocialIcon platform={platform} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="text-center text-xs leading-[1.28] text-cream/70">{copyright}</p>
        </footer>
      </div>
    </div>
  );
}
