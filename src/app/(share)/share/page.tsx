import { ShareProfile } from "@/components/sections/share-profile";
import { buildShareLinks, sharePage } from "@/content/share";
import { pageMetadata } from "@/lib/seo";
import { getContact, getFooter } from "@/lib/site-settings";

export const metadata = pageMetadata("/share");

export default async function SharePage() {
  const footer = await getFooter();
  const contact = await getContact();
  return (
    <main className="flex flex-1 flex-col">
      <ShareProfile
        logoUrl={footer.logoUrl}
        heading={sharePage.heading}
        description={sharePage.description}
        links={buildShareLinks(contact)}
        social={footer.social}
        copyright={footer.copyright}
      />
    </main>
  );
}
