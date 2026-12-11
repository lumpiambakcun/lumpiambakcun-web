import { Globe } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import type { ShareLink } from "@/components/sections/share-link-button";
import { orderChannels } from "@/config/site";
import type { Contact } from "@/lib/site-settings-schema";
import { whatsappUrl } from "@/lib/whatsapp";

export const sharePage = {
  heading: "Lumpia Mbak Cun",
  description: "Lumpia khas Semarang, gurih, tanpa pengawet dan MSG. Halal, sejak 1998.",
  whatsappMessage: "Halo Mbak Cun, saya mau pesan lumpia.",
};

export const buildShareLinks = (contact: Contact): ShareLink[] => [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: whatsappUrl(contact.phoneIntl, sharePage.whatsappMessage),
    external: true,
    highlighted: true,
    icon: { kind: "component", Icon: WhatsAppIcon },
  },
  ...orderChannels.flatMap(({ id, label, href, icon }) =>
    href ? [{ id, label, href, external: true, icon: { kind: "image" as const, ...icon } }] : [],
  ),
  {
    id: "website",
    label: "Website",
    href: "/",
    external: false,
    icon: { kind: "component", Icon: Globe },
  },
];
