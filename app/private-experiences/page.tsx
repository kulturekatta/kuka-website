import type { Metadata } from "next";
import SemanticIcon from "../components/SemanticIcon";
import IconLead from "../components/IconLead";
import PrivateExperiencesForm from "./PrivateExperiencesForm";

export const metadata: Metadata = {
  title: "Private Cultural Experiences | KultureKatta",
  description:
    "Create warm, hands-on private experiences for birthdays, families, friends, couples, visiting guests, and intimate celebrations.",
  alternates: {
    canonical: "/private-experiences",
  },
};

const sampleExperiences = [
  { title: "Pottery celebrations", description: "Get your hands into clay and share the pleasure of making something together.", icon: "🏺" },
  { title: "Food & storytelling evenings", description: "Discover the stories behind flavours, ingredients and traditions around a shared table.", icon: "🍲" },
  { title: "Creative bachelorettes", description: "Celebrate with a hands-on artistic experience that gives everyone something to talk about.", icon: "💃" },
  { title: "Family heritage walks", description: "Explore local history and familiar streets through fresh eyes, across generations.", icon: "🗺️" },
  { title: "Parent–child art sessions", description: "Make, experiment and spend time together without worrying about perfect results.", icon: "🎨" },
  { title: "Couples’ creative dates", description: "Trade the usual outing for a shared creative discovery.", icon: "💞" },
  { title: "Curated Pune trails", description: "Spend half a day discovering the city through its stories, neighbourhoods and culture.", icon: "🧭" },
  { title: "Private music baithaks", description: "Gather for an intimate listening experience centred on music and conversation.", icon: "🎵" },
];

const steps = [
  { title: "Tell us about your occasion", description: "Share your group size, interests, location, preferred date and budget." },
  { title: "Choose your experience", description: "We suggest a concept and confirm the format, arrangements and quote with you." },
  { title: "Enjoy your time together", description: "Once agreed, we coordinate the experience so you can focus on your guests." },
];

export default function PrivateExperiencesPage() {
  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="🎉" label="Private Experiences" size="page" align="center" />
          <h1 className="kk-page-heading mx-auto mt-6 max-w-5xl">The art of gathering differently.</h1>
          <p className="kk-body-large mx-auto mt-5 max-w-3xl">Private cultural experiences for birthdays, bachelorettes, family gatherings, dates and days worth making special. We shape the experience around your group, occasion, setting and budget.</p>
          <a href="#private-enquiry" className="kk-button-dark mt-8">Plan a private experience</a>
        </div>
      </section>
      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">A little inspiration</h2>
          <p className="kk-body-large mx-auto mt-4 max-w-3xl text-center">These are starting points, not a fixed menu.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sampleExperiences.map(({ title, description, icon }) => (
              <article key={title} className="rounded-3xl border border-black/10 bg-white p-6">
                <SemanticIcon icon={icon} label={title} size="card" />
                <h3 className="kk-card-title mt-4">{title}</h3>
                <p className="kk-body mt-2">{description}</p>
              </article>
            ))}
          </div>
          <p className="kk-body mx-auto mt-6 max-w-3xl text-center">
            Have something else in mind? Tell us about it in your{" "}
            <a href="#private-enquiry" className="font-semibold underline underline-offset-4">inquiry</a>.
          </p>
        </div>
      </section>
      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">More than a gathering</h2>
          <p className="kk-body-large mx-auto mt-4 max-w-4xl text-center">The experience is the centre of the occasion. Whether you are making something, discovering a place or listening together, we bring the group into the moment through thoughtful curation and relevant cultural practitioners.</p>
        </div>
      </section>
      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">How it works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(({ title, description }) => (
              <article key={title} className="rounded-3xl border border-black/10 bg-white p-6">
                <h3 className="kk-card-title">{title}</h3>
                <p className="kk-body mt-2">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">Pricing</h2>
          <p className="kk-body-large mt-4 text-center">Private experiences start at ₹15,000.</p>
          <p className="kk-body mx-auto mt-4 max-w-4xl text-center">Your final quote depends on group size, duration, venue, materials, food, travel, collaborators and customization. Availability and inclusions are confirmed before booking.</p>
        </div>
      </section>
      <PrivateExperiencesForm />
    </div>
  );
}
