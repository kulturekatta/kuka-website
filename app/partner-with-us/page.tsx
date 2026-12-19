import type { Metadata } from "next";
import SemanticIcon from "../components/SemanticIcon";
import IconLead from "../components/IconLead";
import PartnerForm from "./PartnerForm";

export const metadata: Metadata = {
  title: "Partner With Us | KultureKatta",
  description:
    "Connect with KultureKatta as an artist, facilitator, venue, institution or cultural collaborator.",
  alternates: { canonical: "/partner-with-us" },
};

const partnershipWays = [
  { title: "Artists, makers & facilitators", description: "Share your craft, knowledge or practice.", icon: "🎨" },
  { title: "Venues & cultural spaces", description: "Give meaningful experiences a place to happen.", icon: "🏡" },
  { title: "Institutions & communities", description: "Co-create cultural and learning programs.", icon: "🏫" },
  { title: "Brands & sponsors", description: "Support or collaborate on relevant experiences.", icon: "🤝" },
  { title: "Storytellers & creators", description: "Document and share cultural stories.", icon: "🎙️" },
  { title: "Other collaborators", description: "Bring an idea that doesn’t fit neatly into a box.", icon: "💡" },
];

export default function PartnerWithUsPage() {
  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="🤝" label="Partner With Us" size="page" align="center" />
          <h1 className="kk-page-heading mx-auto mt-6 max-w-5xl">Good things happen when curious people collaborate.</h1>
          <p className="kk-body-large mx-auto mt-5 max-w-3xl">Have a skill, a space, a story, an idea or something wonderfully difficult to categorize? Let’s explore what we could create together.</p>
          <a href="#partner-enquiry" className="kk-button-dark mt-8">Introduce yourself</a>
        </div>
      </section>
      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <h2 id="ways-to-partner-heading" className="kk-section-heading text-center">Ways to collaborate</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipWays.map(({ title, description, icon }) => (
              <article key={title} className="rounded-3xl border border-black/10 bg-white p-6">
                <SemanticIcon icon={icon} label={title} size="card" />
                <h3 className="kk-card-title mt-4">{title}</h3>
                <p className="kk-body mt-2">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">Better together</h2>
          <p className="kk-body-large mx-auto mt-4 max-w-4xl text-center">Introduce yourself. Explore the possibilities with us. Agree on the format, responsibilities and commercial arrangements. Bring the experience to life.</p>
        </div>
      </section>
      <section id="partner-enquiry" className="kk-section-cream kk-section-padding scroll-mt-24" aria-labelledby="partner-enquiry-heading">
        <div className="kk-container">
          <div className="mx-auto max-w-5xl text-left">
            <IconLead icon="🤝" label="Collaboration inquiry" size="page" />
            <h2 id="partner-enquiry-heading" className="kk-section-heading mt-3">Collaboration inquiry</h2>
            <p className="kk-body-large mt-5 max-w-2xl">Tell us about your work, space or idea. Fields marked * are required.</p>
          </div>
          <PartnerForm />
        </div>
      </section>
    </div>
  );
}
