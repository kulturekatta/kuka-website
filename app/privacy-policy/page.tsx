import type { Metadata } from "next";
import Link from "next/link";
import LegalPageLayout, { type LegalSection } from "../components/LegalPageLayout";
import { GENERAL_LEGAL_LAST_UPDATED } from "../data/legalPages";

export const metadata: Metadata = {
  title: "Privacy Policy | KultureKatta",
  description:
    "Learn how KultureKatta collects, uses, stores, and protects information, including consent-based advertising measurement.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const linkClass =
  "font-semibold text-[var(--kk-text)] underline decoration-[var(--kk-accent)]/40 underline-offset-4 hover:text-[var(--kk-accent)]";

const sections: LegalSection[] = [
  {
    id: "about-kulturekatta",
    title: "About this policy",
    content: (
      <>
        <p>KultureKatta is operated by BuffyFish (OPC) Private Limited (“we”, “us” or “our”). This policy covers personal information collected through our website, communications, inquiries and related experiences.</p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>Information you provide may include your name, email, phone or WhatsApp number, city, organization, role, preferred experience, dates, group size, budget and messages. For applications and collaborations, we may also receive professional backgrounds, portfolios, work samples and availability.</p>
        <p>Hosting, security and measurement technologies may collect IP addresses, approximate location, browser, device and operating system details, referring pages, visits, timestamps, errors and campaign identifiers.</p>
        <p>Where relevant to an experience, we may receive limited allergy, accessibility or safety information and identifiable photographs, recordings or testimonials under the applicable consent process.</p>
        <p>Our website does not currently process direct bookings, ticket purchases, accounts or online payments. Do not submit passwords, payment credentials, government identification numbers, biometric information or detailed medical records through general inquiry forms.</p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use your information",
    content: (
      <>
        <p>We use information to respond to inquiries, understand requirements, prepare proposals, coordinate experiences and partnerships, evaluate applications, maintain business records, improve services, prevent misuse and comply with legal obligations or address legal claims. We may contact you through the details you provide. Optional advertising measurement is subject to the relevant consent. We use personal information for the stated purposes with consent or another basis permitted by applicable law.</p>
      </>
    ),
  },
  {
    id: "cookies-and-storage",
    title: "Cookies and advertising",
    content: (
      <>
        <p>We use browser storage to remember cookie choices and may retain first-party campaign attribution, including UTM parameters, Meta click identifiers, landing pages and first-visit timestamps. With optional-cookie consent, Meta Pixel may record page views and successful inquiries, together with technical and browser identifiers. Meta may use received information for advertising, matching, measurement and analytics under its own policies. See our <Link className={linkClass} href="/cookie-policy">Cookie Policy</Link> for details and use Cookie Settings in the footer to change your choice.</p>
      </>
    ),
  },
  {
    id: "service-providers",
    title: "Sharing and service providers",
    content: (
      <>
        <p>We do not sell or rent personal information. We may share information as necessary with authorized team members, facilitators, venues, collaborators, professional advisers and authorities where legally required. Service providers may include Netlify (hosting), Resend (form email delivery), Zoho Mail (business email), Meta (consent-based advertising measurement), and providers supporting security, communications and storage. We aim to limit sharing to the relevant purpose.</p>
      </>
    ),
  },
  {
    id: "marketing-communications",
    title: "Marketing communications",
    content: (
      <>
        <p>Submitting an inquiry does not automatically subscribe you to marketing. We may send promotional communications where you have requested them, subscribed or where otherwise permitted by applicable law. You may opt out by emailing <a className={linkClass} href="mailto:hey@kulturekatta.com?subject=Privacy%20Request">hey@kulturekatta.com</a>. Necessary inquiry, administrative and legal communications may continue.</p>
      </>
    ),
  },
  {
    id: "childrens-information",
    title: "Children’s information",
    content: (
      <>
        <p>Persons under 18 should not independently submit personal information. Where a child’s information is needed, a parent, legal guardian or appropriately authorized institution should provide it, with parental or guardian consent as required by law. Identifiable promotional images of children require appropriate authorization. We use children’s information only for relevant purposes and subject to applicable safeguards.</p>
        <p>We do not knowingly use children’s personal information for targeted advertising or behavioural monitoring. Parents and guardians should decline optional advertising cookies on devices used by children and contact us if they believe a child has provided information without appropriate authorization.</p>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "Data retention and security",
    content: (
      <>
        <p>We retain information only as reasonably necessary for inquiries, engagements, applications, record-keeping, security, compliance and disputes. Information no longer required is deleted or anonymized, subject to lawful retention obligations. Browser campaign attribution is used for up to 30 days and expired information is removed when next checked; submitted inquiry records follow the applicable business retention requirements. Meta controls retention of data it receives.</p>
        <p>We use reasonable administrative, technical and organizational safeguards, although no system or transmission can be guaranteed completely secure.</p>
        <p>If a personal-data breach occurs, we will investigate, take reasonable steps to limit harm and provide notices to affected individuals and authorities where applicable law requires them.</p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-party services and international processing",
    content: (
      <>
        <p>External websites and platforms have their own privacy practices. Some providers may process information outside India, subject to applicable legal requirements and the laws of the relevant jurisdiction.</p>
      </>
    ),
  },
  {
    id: "privacy-requests",
    title: "Your privacy rights and contact",
    content: (
      <>
        <p>Subject to applicable law, including as relevant provisions come into force, you may ask for information about personal data being processed, request correction, completion, updating or erasure, withdraw consent, opt out of marketing, raise a privacy grievance or nominate another individual to exercise applicable rights in the event of death or incapacity. Withdrawing consent does not affect processing already carried out lawfully, and information may still be retained where required for an engagement, legal obligation or claim.</p>
        <p>To exercise a privacy right or raise a grievance, email <a className={linkClass} href="mailto:hey@kulturekatta.com?subject=Privacy%20Request">hey@kulturekatta.com</a> with the subject “Privacy Request”, or call/WhatsApp <a className={linkClass} href="tel:+919730244996">+91 97302 44996</a>. We may verify your identity and will respond within the period required by applicable law. If a grievance remains unresolved after you have used our process, you may approach the Data Protection Board of India when the relevant statutory mechanism applies.</p>
        <p>Privacy contact: BuffyFish (OPC) Private Limited, operating as KultureKatta, Pune, Maharashtra, India. The contact details above are monitored by a person authorized to answer questions about our processing of personal information.</p>
      </>
    ),
  },
  {
    id: "policy-changes",
    title: "Changes to this policy",
    content: (
      <>
        <p>We may update this policy as our services, practices or legal obligations change. The revision date will appear at the top of the published page.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      icon="🔐"
      iconLabel="Privacy and personal information"
      title="Privacy Policy"
      description="How we collect, use, store and protect personal information."
      lastUpdated={GENERAL_LEGAL_LAST_UPDATED}
      currentPath="/privacy-policy"
      sections={sections}
    />
  );
}
