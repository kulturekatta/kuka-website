import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import IconLead from "./components/IconLead";
import ScheduledExperienceCard from "./components/ScheduledExperienceCard";
import SemanticIcon from "./components/SemanticIcon";
import { archivedExperienceHref, pastExperiencesPath } from "./data/archiveExperiences";
import { getUpcomingExperiences, hasExperienceEnded, kirigamiWorkshop } from "./data/scheduledExperiences";

export const metadata: Metadata = {
  title:
    "KultureKatta | Culture-Led Experiences for Organizations & Private Groups",
  description:
    "KultureKatta designs culture-led workshops, city trails, creative sessions, festive experiences, and custom gatherings for organizations, teams, and private groups.",
  alternates: {
    canonical: "/",
  },
};

const pathways = [
  {
    title: "For Organizations",
    description: "Bring your team or institution together through shared learning, creativity and celebration.",
    cta: "Explore for organizations",
    href: "/for-organizations",
    icon: "🏢 🎟️",
    iconLabel: "For Organizations",
  },
  {
    title: "Private Experiences",
    description: "Make time together special, whether it’s a birthday, a family gathering or a day with friends.",
    cta: "Plan a private experience",
    href: "/private-experiences",
    icon: "🎟️ 🔒",
    iconLabel: "Private experiences",
  },
  {
    title: "Open Experiences",
    description: "Join a workshop, walk or cultural gathering open to everyone.",
    cta: "Explore open experiences",
    href: "/experiences/upcoming",
    icon: "🎟️",
    iconLabel: "Open",
  },
];

const pastHighlights = [
  ["Kokedama Workshops", "Pune & Goa"],
  ["Medieval Indian Games", "Pune"],
  ["Coffee Brewing Katta", "Pune"],
  ["Storytelling, but Forensics", "Pune"],
  ["Kirigami Katta", "Pune"],
  ["Juggling Workshop", "Mumbai"],
];

export default async function HomePage() {
  await connection();
  const featuredWorkshops = getUpcomingExperiences()
    .filter((experience) => experience.categorySlug === "workshops")
    .slice(0, 3);
  const kirigamiHref = hasExperienceEnded(kirigamiWorkshop)
    ? archivedExperienceHref(kirigamiWorkshop.archiveSlug)
    : kirigamiWorkshop.href;

  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="🕯️" label="KultureKatta" size="page" align="center" />
          <p className="kk-page-label mt-6">KultureKatta</p>
          <h1 className="kk-page-heading mx-auto mt-5 max-w-5xl">
            Culture-led experiences.
            <br />
            Meaningful time together.
          </h1>
          <p className="kk-page-intro mx-auto mt-6 max-w-3xl">Thoughtfully curated workshops, walks, conversations, games, food, music and cultural encounters for organizations, private groups and curious individuals.</p>
          <div className="mx-auto mt-8 flex w-full max-w-xs flex-col items-stretch gap-4 sm:max-w-none sm:items-center">
            <Link href="/experiences" className="kk-button-dark">Explore Experiences</Link>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/for-organizations" className="kk-button-on-light">Plan for an Organization</Link>
              <Link href="/private-experiences" className="kk-button-on-light">Plan a Private Experience</Link>
            </div>
          </div>
          <div className="mt-10 overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-sm">
            <Image
              src="/images/home/hero-katta.jpg"
              alt="KultureKatta cultural experience"
              width={4000}
              height={2256}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <div className="text-center">
            <IconLead icon="🚪" label="Pick your doorway" align="center" />
            <h2 className="kk-section-heading mt-5">Choose your Katta</h2>
          </div>
          <div className="kk-grid-3 mt-8">
            {pathways.map(({ title, description, icon, iconLabel, href, cta }) => (
              <article key={title} className="kk-card kk-card--compact">
                <SemanticIcon icon={icon} label={iconLabel} size="card" />
                <h3 className="kk-card-title mt-4">{title}</h3>
                <p className="kk-card-body mt-3 flex-1">{description}</p>
                <Link href={href} className="kk-link-dark mt-4 self-start">{cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container text-center">
          <IconLead icon="🧭" label="Moods and moments" align="center" />
          <h2 className="kk-section-heading mt-5">Find your kind of curious</h2>
          <p className="kk-body mt-4">Start with how you feel or what’s happening around you.</p>
          <Link href="/moods-and-moments" className="kk-button-on-light mt-7">Explore Moods &amp; Moments</Link>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <div className="text-center">
            <IconLead icon="📅" label="Upcoming experiences" align="center" />
            <h2 className="kk-section-heading mt-5">Coming up next</h2>
          </div>
          {featuredWorkshops.length > 0 ? (
            <div className="mx-auto mt-7 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredWorkshops.map((experience) => (
                <ScheduledExperienceCard
                  key={experience.href}
                  experience={experience}
                  heading="h3"
                  layout="stacked"
                />
              ))}
            </div>
          ) : (
            <div className="kk-panel mx-auto mt-7 max-w-3xl text-center">
              <h3 className="kk-card-title">New Kattas are brewing.</h3>
              <p className="kk-body mt-3">Check back for the next workshop dates.</p>
            </div>
          )}
          {featuredWorkshops.length > 0 && (
            <div className="mt-5 text-center">
              <Link href="/experiences/upcoming" className="kk-link-dark">View all upcoming experiences</Link>
            </div>
          )}
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <div className="text-center">
            <IconLead icon="📸 🎪" label="Past KultureKatta experiences" align="center" />
            <h2 className="kk-section-heading mt-5">Kattas we’ve brought to life</h2>
          </div>
          <ul className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pastHighlights.map(([title, city]) => (
              <li key={title} className="rounded-2xl border border-black/10 bg-white px-5 py-4">
                <p className="font-semibold text-[var(--kk-text)]">
                  {title === "Kirigami Katta" ? (
                    <Link href={kirigamiHref} className="kk-link-dark">{title}</Link>
                  ) : title}
                </p>
                <p className="kk-card-meta mt-1">{city}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center">
            <Link href={pastExperiencesPath} className="kk-link-dark">View past experiences</Link>
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container text-center">
          <h2 className="kk-section-heading">Let’s make something together</h2>
          <p className="kk-body mt-4">Have a skill, space or idea to share?</p>
          <Link href="/partner-with-us" className="kk-button-dark mt-6">Partner with KuKa</Link>
        </div>
      </section>
    </div>
  );
}
