import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout, { type LegalSection } from "../components/LegalPageLayout";
import { GENERAL_LEGAL_LAST_UPDATED } from "../data/legalPages";

export const metadata: Metadata = {
  title: "Disclaimer | KultureKatta",
  description:
    "Important information about KultureKatta experiences, participation, facilitators, collaborators, and website content.",
  alternates: { canonical: "/disclaimer" },
};

const linkClass =
  "font-semibold text-[var(--kk-text)] underline decoration-[var(--kk-accent)]/40 underline-offset-4 hover:text-[var(--kk-accent)]";

const sections: LegalSection[] = [
  {
    id: "website-information",
    title: "Website information and experience availability",
    content: (
      <>
        <p>KultureKatta is operated by BuffyFish (OPC) Private Limited, Pune, India. We make reasonable efforts to keep website information accurate and current. Descriptions, images, prices, schedules, venues, materials and availability may change. Our <Link className={linkClass} href="/terms-of-use">Terms of Use</Link> and accepted booking terms explain confirmation, changes, cancellations and refunds.</p>
      </>
    ),
  },
  {
    id: "participation-safety",
    title: "Participation, safety and wellbeing",
    content: (
      <>
        <p>Experiences may involve movement, outdoor activity, food, allergens, tools, plants, travel or other hands-on participation. Consider your circumstances, follow reasonable instructions and communicate relevant allergies, accessibility or safety needs in advance. Children must have the supervision or authorization specified for the experience.</p>
        <p>Unless expressly identified otherwise, wellness, mindfulness, food, movement and educational experiences are experiential and informational, not medical, psychological, nutritional, legal, financial or other professional advice. They are not intended to diagnose, treat or prevent conditions or replace advice from qualified professionals.</p>
      </>
    ),
  },
  {
    id: "collaborators",
    title: "Facilitators, collaborators and external services",
    content: (
      <>
        <p>We may work with independent artists, educators, performers, venues and other partners. Their opinions and creative expressions do not necessarily represent our views. Responsibilities depend on the agreed arrangements and applicable law. External websites and services have their own content, terms and practices. Intellectual property provisions are set out in our <Link className={linkClass} href="/terms-of-use">Terms of Use</Link>.</p>
      </>
    ),
  },
  {
    id: "liability-rights",
    title: "Liability and legal rights",
    content: (
      <>
        <p>To the extent permitted by law, we are not responsible for losses arising solely from reliance on general website information, interruptions outside our reasonable control or independent conduct of unrelated third parties. KultureKatta and its collaborators are expected to exercise reasonable care. Nothing excuses negligence, excludes liability that cannot lawfully be excluded, limits mandatory consumer rights or overrides obligations accepted in a written agreement.</p>
      </>
    ),
  },
  {
    id: "updates-contact",
    title: "Updates and contact",
    content: (
      <>
        <p>We may update this Disclaimer as our activities and services evolve. Questions or concerns may be sent to <a className={linkClass} href="mailto:hey@kulturekatta.com">hey@kulturekatta.com</a> or through our <Link className={linkClass} href="/contact">Contact page</Link>.</p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      icon="⚖️"
      iconLabel="Important notices and responsibilities"
      title="Disclaimer"
      description="Important context about our experiences, website information and collaborators."
      lastUpdated={GENERAL_LEGAL_LAST_UPDATED}
      currentPath="/disclaimer"
      sections={sections}
    />
  );
}
