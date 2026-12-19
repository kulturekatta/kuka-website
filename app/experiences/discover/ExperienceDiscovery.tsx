import Link from "next/link";
import { experienceCategories } from "@/data/experienceCategories";
import IconLead from "../../components/IconLead";
import ScheduledExperienceCard from "../../components/ScheduledExperienceCard";
import { pastExperiencesPath } from "../../data/archiveExperiences";
import type { ScheduledExperience } from "../../data/scheduledExperiences";
import CuriousShuffle from "./CuriousShuffle";
import ExperienceGlyph from "./ExperienceGlyph";

const categoryCopy: Record<string, { title: string; description: string }> = {
  workshops: { title: "Workshops", description: "Get your hands busy with pottery, textiles, kokedama, kirigami and other creative practices." },
  food: { title: "Food & Senses", description: "Explore food traditions, coffee rituals, fermentation, tastings, scent and texture." },
  walks: { title: "Walks & Trails", description: "Discover heritage, nature, neighbourhood stories and the hidden layers of familiar places." },
  talks: { title: "Talks & Salons", description: "Sit with an idea: science, philosophy, art, ecology, identity and the wonderfully strange business of being human." },
  words: { title: "Words & Open Mics", description: "Read, write, recite or listen through book clubs, poetry, writing circles and spoken word." },
  sound: { title: "Music & Sound", description: "Explore listening rooms, singing circles, songwriting, jams and sound journeys." },
  stories: { title: "Stories & Screen", description: "Discover theatre, film, documentaries, puppetry, oral histories and visual storytelling." },
  movement: { title: "Dance & Movement", description: "Find expression through dance, rhythm, flow arts and physical theatre." },
  games: { title: "Games & Play", description: "Rediscover traditional games, puzzles, juggling and beautifully unserious challenges." },
};

const moods = [
  "I want to make something with my hands.",
  "I want to meet people without networking.",
  "I want to learn something strange and specific.",
  "I want to slow down and find meaning.",
];

export default function ExperienceDiscovery({ upcoming }: { upcoming: ScheduledExperience[] }) {
  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section data-testid="experiences-hero" className="kk-section-light kk-hero-padding">
        <div
          data-testid="experiences-hero-grid"
          className="kk-container text-center"
        >
          <div data-testid="experiences-hero-copy">
          <IconLead icon="🌀" label="Explore experiences" size="page" align="center" />
          <p className="kk-page-label mt-6">Explore Experiences</p>
          <h1 className="kk-page-heading mx-auto mt-5 max-w-5xl">
            Pick a rabbit hole. We’ll bring the culture.
          </h1>
          <p className="kk-page-intro mx-auto mt-6 max-w-3xl">
            Make, walk, taste, listen, play or question. Our participatory cultural experiences invite you to try something unfamiliar and leave with a story. Sometimes with a plant. Sometimes with flour on your sleeve. Occasionally with a new obsession.
          </p>
          <div
            data-testid="experiences-hero-actions"
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/experiences/upcoming" className="kk-button-dark">Browse upcoming experiences</Link>
            <a href="#curiosity-generator" className="kk-button-on-light">I’m feeling curious</a>
            <Link href={pastExperiencesPath} className="kk-link-dark">Past experiences</Link>
          </div>
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <div className="mx-auto max-w-3xl text-center">
            <IconLead icon="📅" label="Upcoming experiences" align="center" />
            <h2 className="kk-section-heading mt-5">Your next little cultural adventure</h2>
            <p className="kk-body mt-4">Find out what’s coming up at KuKa, from hands-on workshops to unexpected neighbourhood discoveries.</p>
          </div>
          {upcoming.length > 0 ? (
            <div className="mx-auto mt-7 grid max-w-5xl gap-5">
              {upcoming.slice(0, 3).map((experience) => (
                <ScheduledExperienceCard key={experience.href} experience={experience} heading="h3" />
              ))}
              <Link href="/experiences/upcoming" className="kk-link-dark justify-self-center">
                View all upcoming experiences
              </Link>
            </div>
          ) : (
            <div className="kk-panel mx-auto mt-7 max-w-3xl text-center">
              <p className="kk-body">
                Nothing on the calendar just yet?{" "}
                <Link href={pastExperiencesPath} className="kk-link-dark">Explore past experiences</Link>
                {" "}or{" "}
                <a href="https://wa.me/919730244996" target="_blank" rel="noopener noreferrer" className="kk-link-dark">WhatsApp us</a>
                {" "}to find out what’s next.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <div className="mx-auto max-w-3xl text-center">
            <IconLead icon="🚪" label="Doors into KuKa" align="center" />
            <h2 className="kk-section-heading mt-5">Not events. Little cultural adventures.</h2>
            <p className="kk-body mt-4">Choose the kind of experience that calls you in.</p>
          </div>
          <div className="kk-grid-3 mt-8">
            {experienceCategories.map(({ slug, href, icon, title, heroSubtitle }) => {
              const copy = categoryCopy[slug] ?? { title, description: heroSubtitle };
              return (
                <Link key={slug} href={href} className="kk-card kk-card--compact kk-card--interactive">
                  <ExperienceGlyph icon={icon} label={title} size="card" />
                  <h3 className="kk-card-title mt-4">{copy.title}</h3>
                  <p className="kk-card-body mt-3">{copy.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container text-center">
          <IconLead icon="🌈" label="Explore by mood" align="center" />
          <h2 className="kk-section-heading mt-5">What kind of curious are you today?</h2>
          <p className="kk-body mt-4">Not sure what to do? Start with how you feel.</p>
          <ul className="mx-auto mt-7 grid max-w-4xl gap-3 sm:grid-cols-2">
            {moods.map((mood) => (
              <li key={mood} className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-[var(--kk-text)]">{mood}</li>
            ))}
          </ul>
          <Link href="/moods-and-moments#moods" className="kk-button-on-light mt-7">Explore by Mood</Link>
        </div>
      </section>

      <CuriousShuffle />

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container text-center">
          <IconLead icon="📸 🎪" label="Past KultureKatta experiences" align="center" />
          <h2 className="kk-section-heading mt-5">A little look back</h2>
          <p className="kk-body mx-auto mt-4 max-w-2xl">
            Things we’ve made, places we’ve explored and stories we’ve collected along the way.
          </p>
          <Link href={pastExperiencesPath} className="kk-button-on-light mt-7">Browse past experiences</Link>
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <div className="kk-panel mx-auto max-w-4xl text-center">
            <h2 className="kk-section-heading">Make it your own</h2>
            <p className="kk-body mx-auto mt-4 max-w-2xl">
              Want a katta just for your people? We design private gatherings and experiences for organizations, too.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/private-experiences" className="kk-button-dark">Private experiences</Link>
              <Link href="/for-organizations" className="kk-button-on-light">For organizations</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
