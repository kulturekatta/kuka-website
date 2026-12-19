import Link from "next/link";
import { connection } from "next/server";
import IconLead from "../../components/IconLead";
import ScheduledExperienceCard from "../../components/ScheduledExperienceCard";
import { getUpcomingExperiences } from "../../data/scheduledExperiences";
import ExperienceScheduleNavigation from "../ExperienceScheduleNavigation";

export default async function UpcomingExperiencesPage() {
  await connection();
  const experiences = getUpcomingExperiences();

  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container">
          <div className="text-center">
            <IconLead icon="📅" label="Upcoming experiences" size="page" align="center" />
            <p className="kk-page-label mt-6">The KuKa Calendar</p>
            <h1 className="kk-page-heading mx-auto mt-6 max-w-5xl">Good things are coming.</h1>
            <p className="kk-page-intro mx-auto mt-6 max-w-3xl">
              Discover our upcoming workshops, walks, conversations and cultural adventures.
            </p>
            <ExperienceScheduleNavigation current="upcoming" />
          </div>

          <div id="upcoming" className="mx-auto mt-9 max-w-5xl scroll-mt-24">
            {experiences.length > 0 ? (
              <div className="grid gap-5">
                {experiences.map((experience) => (
                  <ScheduledExperienceCard key={experience.href} experience={experience} />
                ))}
              </div>
            ) : (
              <div className="kk-panel text-center">
                <h2 className="kk-card-title">Something is brewing.</h2>
                <p className="kk-body mx-auto mt-3 max-w-2xl">
                  We don’t have any upcoming dates to announce just yet. In the meantime,
                  discover what we’ve been up to or plan a Katta of your own.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">
                  <Link href="/experiences" className="kk-link-dark">Explore Experiences</Link>
                  <Link href="/private-experiences" className="kk-link-dark">Plan a Private Experience</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

