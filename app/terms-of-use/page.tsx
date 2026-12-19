import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout, { type LegalSection } from "../components/LegalPageLayout";
import { GENERAL_LEGAL_LAST_UPDATED } from "../data/legalPages";

export const metadata: Metadata = {
  title: "Terms of Use | KultureKatta",
  description:
    "Terms governing your use of the KultureKatta website and services.",
  alternates: {
    canonical: "/terms-of-use",
  },
};

const linkClass =
  "font-semibold text-[var(--kk-text)] underline decoration-[var(--kk-accent)]/40 underline-offset-4 hover:text-[var(--kk-accent)]";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "About these terms",
    content: (
      <>
        <p>KultureKatta is operated by BuffyFish (OPC) Private Limited. We design and coordinate culture-led experiences, including workshops, walks, trails, talks, creative sessions and programmes for organizations and private groups. By using this website, you agree to these Terms of Use. Our <Link className={linkClass} href="/privacy-policy">Privacy Policy</Link> separately explains personal-data handling; acceptance of these terms is not blanket consent to optional tracking.</p>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility and children’s participation",
    content: (
      <>
        <p>Bookings must be made by persons legally capable of entering a binding agreement. Inquiries or registrations for children must be made by a parent, guardian or properly authorized adult or institution. The responsible adult or institution must follow communicated consent, supervision, pickup, emergency-contact and safeguarding requirements. Experiences are not childcare unless expressly offered as such.</p>
      </>
    ),
  },
  {
    id: "inquiries-proposals",
    title: "Inquiries, proposals, bookings and payments",
    content: (
      <>
        <p>Website information is not a binding offer unless expressly stated. An inquiry does not reserve a date, guarantee availability or create a contract or payment obligation. Proposals may depend on validity periods, facilitator and venue availability, group size, travel, materials, production costs, taxes and advance payments.</p>
        <p>Before confirmation, applicable prices, inclusions, exclusions, payment schedules and booking conditions will be communicated. Confirmation requires acceptance of the relevant terms and any required payment, information or documentation. The website currently does not process direct bookings or payments. External payment or booking services may have their own terms.</p>
      </>
    ),
  },
  {
    id: "cancellations",
    title: "Cancellations, rescheduling and refunds",
    content: (
      <>
        <p>Experience-specific cancellation, transfer, rescheduling and refund terms communicated before confirmation apply, subject to mandatory law. Where no separate terms were communicated, contact us promptly; refunds or credits will be assessed in light of applicable rights and non-recoverable committed costs.</p>
        <p>We may modify, postpone, relocate, replace or cancel an experience due to facilitator or venue issues, low participation, safety, weather, restrictions, supply or transport disruptions or circumstances beyond reasonable control. We will make reasonable efforts to communicate material changes and offer an appropriate alternative, credit or refund under the booking terms and applicable law. Separate travel, accommodation or incidental costs are not our responsibility unless agreed or required by law.</p>
      </>
    ),
  },
  {
    id: "participant-responsibilities",
    title: "Participation, conduct and safety",
    content: (
      <>
        <p>Participants must provide accurate information, follow reasonable safety and venue instructions, use materials and equipment as directed, respect others and avoid unlawful, discriminatory, threatening, abusive or seriously disruptive conduct. We may refuse participation or ask someone to leave where conduct creates a safety risk or seriously affects others.</p>
        <p>Participants should assess activity suitability and communicate relevant allergies, accessibility or safety needs in advance. See our <Link className={linkClass} href="/disclaimer">Disclaimer</Link> for the nature and limitations of experiential and wellbeing activities.</p>
      </>
    ),
  },
  {
    id: "organizations-private-groups",
    title: "Organizations and private groups",
    content: (
      <>
        <p>Commissioning clients must provide accurate participant and venue details, obtain necessary permissions and consents, communicate relevant requirements, ensure agreed access, infrastructure and supervision, and comply with the accepted proposal or agreement.</p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property and participant-created work",
    content: (
      <>
        <p>Website content, branding, graphics, layouts, photographs, descriptions, frameworks and proprietary experience materials belong to BuffyFish (OPC) Private Limited or are used with permission. Public page links may be shared for personal or legitimate business reference. Except as permitted by law or authorized by the rights holder, substantial content may not be copied, republished, sold, licensed, modified or commercially exploited. Contact us with supporting details if you believe content infringes your rights.</p>
        <p>Participants generally retain ownership of their original creations unless separately agreed. Participation does not authorize copying or commercial use of another participant’s work, facilitator materials or KultureKatta’s proprietary materials.</p>
      </>
    ),
  },
  {
    id: "photography",
    title: "Photography and documentation",
    content: (
      <>
        <p>Photography, video, audio and testimonials may be collected or used in accordance with the information and consent process communicated for the experience. Appropriate additional authorization is required for promotional use of identifiable images of children. See our <Link className={linkClass} href="/privacy-policy">Privacy Policy</Link> for personal-data handling.</p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable website use",
    content: (
      <>
        <p>Do not use the website unlawfully, attempt unauthorized access, transmit malware or spam, interfere with performance or security, impersonate others, knowingly submit false information, scrape or harvest information at scale without permission, or infringe the rights of others.</p>
      </>
    ),
  },
  {
    id: "availability-accuracy",
    title: "Website accuracy and third-party services",
    content: (
      <>
        <p>We aim to keep information current but cannot guarantee uninterrupted, complete or error-free website availability. Experience details may change. External services, including social media, maps, messaging, booking and payment platforms, have their own terms and practices. See our <Link className={linkClass} href="/disclaimer">Disclaimer</Link> for further context.</p>
      </>
    ),
  },
  {
    id: "complaints",
    title: "Customer questions and grievances",
    content: (
      <>
        <p>Questions about an inquiry, proposal, booking, payment, cancellation or experience may be sent through our <Link className={linkClass} href="/contact">Contact page</Link> or by email to <a className={linkClass} href="mailto:hey@kulturekatta.com?subject=Customer%20Grievance">hey@kulturekatta.com</a> with the subject “Customer Grievance”. Please include enough information for us to identify the relevant interaction and understand the requested resolution. We will acknowledge and handle complaints in accordance with applicable law.</p>
        <p>Privacy requests and personal-data grievances are handled under our <Link className={linkClass} href="/privacy-policy">Privacy Policy</Link>.</p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Liability, governing law and jurisdiction",
    content: (
      <>
        <p>To the extent permitted by law, we are not liable for indirect, incidental, special or consequential losses resulting solely from use of or inability to use this website. Nothing excludes liability that cannot lawfully be excluded, excuses negligence or limits mandatory consumer rights. Indian law applies; subject to mandatory consumer-protection and other laws, courts with jurisdiction in Pune, Maharashtra, will have jurisdiction.</p>
      </>
    ),
  },
  {
    id: "terms-changes",
    title: "Updates and contact",
    content: (
      <>
        <p>Revised terms apply to subsequent website use after publication. Confirmed engagements remain governed by their accepted terms unless otherwise agreed or required by law. Contact BuffyFish (OPC) Private Limited, operating as KultureKatta, Pune, Maharashtra, India, at <a className={linkClass} href="mailto:hey@kulturekatta.com">hey@kulturekatta.com</a>.</p>
      </>
    ),
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalPageLayout
      icon="📜"
      iconLabel="Terms and website conditions"
      title="Terms of Use"
      description="The terms governing website use, inquiries and engagements."
      lastUpdated={GENERAL_LEGAL_LAST_UPDATED}
      currentPath="/terms-of-use"
      sections={sections}
    />
  );
}
