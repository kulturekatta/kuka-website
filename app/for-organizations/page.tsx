import type { Metadata } from "next";
import SemanticIcon from "../components/SemanticIcon";
import IconLead from "../components/IconLead";
import OrganizationInquiryForm from "./OrganizationInquiryForm";

export const metadata: Metadata = {
  title: "Culture-Led Programs for Organizations | KultureKatta",
  description:
    "Plan participatory workshops, team experiences, school programs, institutional collaborations, and custom cultural programs with KultureKatta.",
  alternates: {
    canonical: "/for-organizations",
  },
};

const audiences = [
  { title: "Companies & startups", description: "Employees, leadership teams, clients and partners." },
  { title: "Schools, colleges & universities", description: "Students, educators, faculty and campus communities." },
  { title: "Healthcare organizations", description: "Clinical, support and administrative teams." },
  { title: "NGOs, foundations & social enterprises", description: "Staff, volunteers and community groups." },
  { title: "Cultural, civic & public institutions", description: "Museums, libraries, galleries and public bodies." },
  { title: "Associations, networks & communities", description: "Professional bodies, alumni, founders and member groups." },
];

const programs = [
  { title: "Team engagement & offsites", description: "Collaborative experiences that encourage interaction beyond everyday work routines.", icon: "🤝" },
  { title: "Celebrations & milestones", description: "Festive gatherings, annual days, achievements and shared organizational rituals.", icon: "🎉" },
  { title: "Learning & institutional programs", description: "Hands-on, interdisciplinary sessions for students, educators and institutional communities.", icon: "🎓" },
  { title: "Client, delegation & city experiences", description: "Locally rooted cultural encounters for visiting groups, clients and partners.", icon: "🧭" },
  { title: "Entrepreneurship & innovation", description: "Interactive sessions for founders and teams to explore ideas, work through challenges and learn together.", icon: "💡" },
  {
    title: "Rewards, Gifting & Merchandise",
    description: "Recognise achievements, thank clients and partners, and mark occasions with gifts and branded keepsakes.",
    icon: "🎁",
  },
];

const formats = [
  { title: "Make", description: "Pottery, textiles, art, craft and gardening." },
  { title: "Walk", description: "Heritage, nature, neighbourhood and clue trails." },
  { title: "Play", description: "Traditional games, puzzles and collaborative challenges." },
  { title: "Listen", description: "Music, oral histories, storytelling and reflective conversations." },
  { title: "Taste", description: "Regional food, coffee, tea, baking and fermentation." },
  { title: "Learn", description: "Creative labs, demonstrations and interdisciplinary discussions." },
];

const steps = [
  { title: "Share your brief", description: "Tell us your objectives, group size, location, timeline and budget." },
  { title: "Review your proposal", description: "We recommend a concept, format, facilitator, materials, venue arrangements and flow, with a tailored quote for approval." },
  { title: "Experience it together", description: "Once agreed, we coordinate and host the program so your group can participate." },
];

export default function ForOrganizationsPage() {
  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="🏢" label="For Organizations" size="page" align="center" />
          <h1 className="kk-page-heading mx-auto mt-6 max-w-5xl">
            Bring your people together.
            <br />
            Give them something worth sharing.
          </h1>
          <p className="kk-body-large mx-auto mt-5 max-w-3xl">Culture-led experiences for organizations, teams and institutions — from creative offsites and shared learning to celebrations and cultural immersions.</p>
          <a href="#organization-inquiry" className="kk-button-dark mt-8">Plan an experience</a>
        </div>
      </section>
      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">Who we work with</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map(({ title, description }) => (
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
          <h2 className="kk-section-heading text-center">What we design</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map(({ title, description, icon }) => (
              <article key={title} className="rounded-3xl border border-black/10 bg-white p-6">
                <SemanticIcon icon={icon} label={title} size="card" />
                <h3 className="kk-card-title mt-4">{title}</h3>
                <p className="kk-body mt-2">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">Experience formats</h2>
          <p className="kk-body-large mx-auto mt-4 max-w-3xl text-center">Choose a starting point or combine formats into a single program.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {formats.map(({ title, description }) => (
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
          <h2 className="kk-section-heading text-center">What makes it KuKa?</h2>
          <p className="kk-body-large mx-auto mt-4 max-w-4xl text-center">We bring culture into the experience itself, not just its theme. Participants are invited to make, explore, question and engage, guided by practitioners with relevant expertise. We choose the format to suit the group rather than fitting the group into a standard activity.</p>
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
          <p className="kk-body mx-auto mt-6 max-w-3xl text-center">Programs may be a few hours, a full day or multiple days, depending on the brief and availability.</p>
        </div>
      </section>
      <OrganizationInquiryForm />
    </div>
  );
}
