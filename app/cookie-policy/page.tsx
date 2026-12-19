import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout, { type LegalSection } from "../components/LegalPageLayout";
import { GENERAL_LEGAL_LAST_UPDATED } from "../data/legalPages";

export const metadata: Metadata = {
  title: "Cookie Policy | KultureKatta",
  description:
    "Learn how KultureKatta uses cookies, local storage, the Meta Pixel, and similar browser technologies.",
  alternates: {
    canonical: "/cookie-policy",
  },
};

const linkClass =
  "font-semibold text-[var(--kk-text)] underline decoration-[var(--kk-accent)]/40 underline-offset-4 hover:text-[var(--kk-accent)]";

const sections: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "Cookies and browser storage",
    content: (
      <>
        <p>Cookies are small files stored on a device to support website functions or measurement. Browser local storage retains information in your browser but is not automatically sent with every website request. KultureKatta uses these technologies to remember choices and support campaign measurement.</p>
      </>
    ),
  },
  {
    id: "what-we-store",
    title: "Technologies we use",
    content: (
      <>
        <p>kuka-cookie-consent-v1 — Strictly necessary preference storage. Remembers acceptance or rejection of optional cookies until changed or cleared.</p>
        <p>kuka-growth-attribution-v1 — First-party campaign-attribution storage. It may retain UTM parameters, Meta’s fbclid, referrer, original landing page and first-visit time so an inquiry can be attributed after navigation. It is used for up to 30 days and may operate regardless of the optional-cookie choice; it does not itself load Meta Pixel or send events to Meta. You may remove it by clearing site data, without preventing use of the website or inquiry forms.</p>
        <p>_fbp and _fbc, where set — Optional Meta cookies or browser identifiers used for advertising measurement, with a documented duration of up to 90 days subject to Meta and browser settings.</p>
        <p>Essential technical processing also supports page delivery, forms, security, spam prevention and error diagnosis.</p>
      </>
    ),
  },
  {
    id: "meta-pixel",
    title: "Meta Pixel and advertising measurement",
    content: (
      <>
        <p>With optional-cookie consent, Meta Pixel may record PageView events and Lead events following successful inquiry submission. Technical data may include page address, IP address, browser and device information, event time and Meta identifiers. We do not deliberately include form-field contents such as name, email, phone, business details or messages in Lead events. Meta may use received data for advertising, matching, measurement and analytics. See Meta’s <a className={linkClass} href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and <a className={linkClass} href="https://www.facebook.com/policies/cookies/" target="_blank" rel="noopener noreferrer">Cookies Policy</a>.</p>
      </>
    ),
  },
  {
    id: "your-cookie-choices",
    title: "Managing your preferences",
    content: (
      <>
        <p>You may accept or decline optional cookies using the banner and change your choice through Cookie Settings in the footer. Declining optional cookies does not prevent website use or inquiry submission. Meta Pixel is intended to remain blocked while consent is absent or declined; withdrawal may reload the website to remove running optional scripts.</p>
        <p>You can inspect, block or clear cookies and local storage in browser settings. Clearing storage may reset your preference and cause the banner to reappear; blocking all storage may affect functionality.</p>
      </>
    ),
  },
  {
    id: "third-party-content",
    title: "Third-party services",
    content: (
      <>
        <p>External platforms, including social media, maps, video, booking and payment services, may use their own technologies when you access them. Review their respective policies. See our <Link className={linkClass} href="/privacy-policy">Privacy Policy</Link> for information about personal-data handling and service providers.</p>
      </>
    ),
  },
  {
    id: "cookie-contact",
    title: "Updates and contact",
    content: (
      <>
        <p>We may update this policy when our technologies or practices change. Questions may be sent to <a className={linkClass} href="mailto:hey@kulturekatta.com">hey@kulturekatta.com</a>. KultureKatta is operated by BuffyFish (OPC) Private Limited.</p>
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      icon="🍪"
      iconLabel="Cookies and browser settings"
      title="Cookie Policy"
      description="How we use cookies, browser storage and advertising measurement."
      lastUpdated={GENERAL_LEGAL_LAST_UPDATED}
      currentPath="/cookie-policy"
      sections={sections}
    />
  );
}
