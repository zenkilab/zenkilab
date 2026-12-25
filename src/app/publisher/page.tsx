import type { Metadata } from "next";
import { LegalPage, LegalSection, LegalLink } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";

// Unlisted on purpose: no links, not in the sitemap or robots.txt; noindex keeps it out of search.
export const metadata: Metadata = {
  ...pageMetadata({ title: "About | Zenki Publisher", description: "What Zenki Publisher is and who uses it.", path: "/publisher" }),
  robots: { index: false, follow: false },
};

const LAST_UPDATED = "December 25, 2026";

export default function Page() {
  return (
    <LegalPage title="Zenki Publisher" lastUpdated={LAST_UPDATED}>
      <LegalSection title="What it is">
        <p>Zenki Publisher is a social media management tool built and run by Zenki Lab. It helps us schedule, publish and review the performance of content on social accounts that Zenki Lab and its sister brands own: Zenki Lab, KOMOUNO, ZenkiTwinCam and Wanderer&apos;s Life.</p>
      </LegalSection>
      <LegalSection title="Who uses it">
        <p>Today it is used only by the Zenki Lab owner and a small number of people the owner has authorised. It is not open to the public and no one can sign up.</p>
      </LegalSection>
      <LegalSection title="What it does">
        <p>It lets an authorised person connect a social account they own or manage, through that platform&apos;s own login and permission screen. It schedules and publishes videos and posts to those accounts in the order the owner has approved, and it reads basic profile information, our own public videos and their engagement statistics so we can see how our content performs.</p>
      </LegalSection>
      <LegalSection title="Platforms">
        <p>TikTok, Instagram, Facebook, YouTube and Threads. Some posts are sent through third-party scheduling services (Postiz, which we host ourselves, and Buffer) that use their own connections to the platforms.</p>
      </LegalSection>
      <LegalSection title="Policies">
        <p>See the <LegalLink href="/publisher/privacy">Privacy Policy</LegalLink> and <LegalLink href="/publisher/terms">Terms of Service</LegalLink>. Contact: <LegalLink href="mailto:privacy@zenkilab.com">privacy@zenkilab.com</LegalLink>.</p>
      </LegalSection>
    </LegalPage>
  );
}
