import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalLink } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";

// Unlisted on purpose: no links, not in the sitemap or robots.txt; noindex keeps it out of search.
export const metadata: Metadata = {
  ...pageMetadata({ title: "Privacy Policy | Zenki Publisher", description: "Privacy policy for Zenki Publisher, Zenki Lab's internal social media tool.", path: "/publisher/privacy" }),
  robots: { index: false, follow: false },
};

const LAST_UPDATED = "December 25, 2026";

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated={LAST_UPDATED}>
      <LegalSection title="1. Scope">
        <p>This policy covers Zenki Publisher, an internal social media management tool operated by Zenki Lab, Sri Lanka. The zenkilab.com website has its own policy at zenkilab.com/privacy. Zenki Publisher is used by Zenki Lab to manage accounts owned by Zenki Lab and its sister brands. It does not collect information from visitors to this page beyond standard server logs.</p>
      </LegalSection>
      <LegalSection title="2. What we receive when an account is connected">
        <p>We receive the account identifier (for TikTok, the open ID), username, display name and profile picture; profile details and statistics such as follower, following, like and video counts; the list of the account&apos;s public videos with their view, like, comment and share counts; and an access token and refresh token issued by the platform, which let the tool post and read on the account&apos;s behalf. For TikTok the permissions requested are user.info.basic, user.info.profile, user.info.stats and video.list. We will add posting permissions to this list only if and when we use them.</p>
      </LegalSection>
      <LegalSection title="3. How we use it">
        <p>Only to publish our own content, to review how that content performed, and to keep the connection working. We do not sell this information, share it with advertisers or data brokers, use it for advertising, or use it to profile other people.</p>
      </LegalSection>
      <LegalSection title="4. Where it is stored and how it is protected">
        <p>Data is stored on a private server operated by Zenki Lab on Oracle Cloud. The dashboard is behind sign-in and is available only to people the owner authorises. Access tokens are kept on that server and used only by the tool. They are protected by server access controls but are not yet separately encrypted at the application level.</p>
      </LegalSection>
      <LegalSection title="5. Third parties">
        <p>Posts sent through Buffer or Postiz are processed by those services under their own terms, and each platform (TikTok, Meta, Google) processes data under its own policy. We do not share connection data with anyone else.</p>
      </LegalSection>
      <LegalSection title="6. Retention and deletion">
        <p>Statistics snapshots are kept for up to 24 months and server logs for 90 days. Access tokens are kept until you disconnect the account and are then removed within 30 days. You can disconnect an account at any time in the platform&apos;s settings (TikTok: Settings, Security and permissions, Apps and services permissions), which stops our access. To ask us to delete the stored data for an account, email <LegalLink href="mailto:privacy@zenkilab.com">privacy@zenkilab.com</LegalLink>; we respond within 30 days.</p>
      </LegalSection>
      <LegalSection title="7. Changes and contact">
        <p>We will post changes here with a new date. Contact: <LegalLink href="mailto:privacy@zenkilab.com">privacy@zenkilab.com</LegalLink>.</p>
      </LegalSection>
    </LegalPage>
  );
}
