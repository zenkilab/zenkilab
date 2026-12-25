import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalLink } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";

// Unlisted on purpose: no links, not in the sitemap or robots.txt; noindex keeps it out of search.
export const metadata: Metadata = {
  ...pageMetadata({ title: "Terms of Service | Zenki Publisher", description: "Terms of service for Zenki Publisher, Zenki Lab's internal social media tool.", path: "/publisher/terms" }),
  robots: { index: false, follow: false },
};

const LAST_UPDATED = "December 25, 2026";

export default function Page() {
  return (
    <LegalPage title="Terms of Service" lastUpdated={LAST_UPDATED}>
      <LegalSection title="1. About these terms">
        <p>These terms cover Zenki Publisher, an internal tool operated by Zenki Lab, Sri Lanka.</p>
      </LegalSection>
      <LegalSection title="2. Use of the tool">
        <p>The tool is available only to the owner and people the owner has explicitly authorised. It is not offered to the public. Access may be changed or withdrawn at any time.</p>
      </LegalSection>
      <LegalSection title="3. Connected accounts">
        <p>An account may be connected only by someone with the right to manage it. We post only content that the account owner has approved. Each connected platform&apos;s own terms continue to apply, and you may disconnect at any time in the platform&apos;s settings.</p>
      </LegalSection>
      <LegalSection title="4. Acceptable use">
        <p>No spam, deception, infringing, unlawful or platform-prohibited content, and no attempt to access data or accounts you are not authorised to use.</p>
      </LegalSection>
      <LegalSection title="5. Availability and liability">
        <p>The tool is provided as is. Posting depends on third-party platforms and services that may change or fail. To the extent the law allows, Zenki Lab is not liable for indirect or consequential loss. These terms are governed by the laws of Sri Lanka.</p>
      </LegalSection>
      <LegalSection title="6. Changes and contact">
        <p>We may update these terms; the date above shows the latest version. Contact: <LegalLink href="mailto:privacy@zenkilab.com">privacy@zenkilab.com</LegalLink>.</p>
      </LegalSection>
    </LegalPage>
  );
}
