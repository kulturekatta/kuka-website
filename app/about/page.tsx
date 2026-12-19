import type { Metadata } from "next";
import Link from "next/link";
import IconLead from "../components/IconLead";

export const metadata: Metadata = {
  title: "About KultureKatta | Culture Made Participatory",
  description:
    "Meet KultureKatta, learn why it exists, and discover its neighborhood-first approach to participatory cultural experiences.",
  alternates: {
    canonical: "/about",
  },
};

const audiences = [
  ["For individuals & communities", "Discover new interests, meet people and spend time doing something meaningful."],
  ["For organizations & teams", "Explore culture-led team engagement, shared learning, creative collaboration and wellbeing experiences."],
  ["For private groups & celebrations", "Create a distinctive shared experience for friends, families, milestones and special occasions."],
  ["For institutions", "Explore co-curated learning and cultural programming for schools, colleges, libraries, museums, foundations and community organizations."],
];
const principles = [
  ["Participation over spectatorship", "Engage with ideas, materials, places and people rather than simply consume entertainment."],
  ["Curiosity over expertise", "Many experiences welcome beginners; you need not be an artist or an expert to get started."],
  ["Thoughtful curation", "The subject, facilitator, format and setting are chosen to complement one another."],
  ["Something to take away", "A new skill, a handmade object, an insight, a memory or a different way of looking at the world."],
  ["Depth over display", "We value meaningful interaction and the freedom to participate at your own pace."],
  ["Habit over hype", "An experience can be the beginning of a lasting interest, not just a weekend plan."],
];
const community = [
  ["Artists & practitioners", "We value fair compensation, creative freedom and respect for expertise."],
  ["Venues & partners", "We see cafés, studios, libraries, workplaces and other spaces as collaborators, not merely locations."],
  ["Participants", "We aim to create welcoming environments across ages, backgrounds and interests, with room for different ways of engaging."],
];
const story = [
  ["2024 · The first kattas", "Indian medieval games and pottery were among the early experiences that helped turn the idea into real gatherings."],
  ["2025 · Broadening our horizons", "We explored new formats, collaborated with practitioners and brought experiences to different spaces and cities."],
  ["2026 · Belonging", "Our focus has broadened to include experiences for organizations, private groups and collaborative cultural programming, while retaining the spirit of the original katta."],
];

export default function AboutPage() {
  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="🏘️" label="About KultureKatta" size="page" align="center" />
          <p className="kk-page-label mt-6">About KultureKatta</p>
          <h1 className="kk-page-heading mx-auto mt-5 max-w-5xl">Culture is what we do.</h1>
          <p className="kk-page-intro mx-auto mt-6 max-w-3xl">KultureKatta (KuKa) designs and curates cultural experiences that bring people together through making, learning, exploring and play. From intimate gatherings to experiences for organizations, private groups and communities, we make culture something to participate in, not simply observe.</p>
          <p className="kk-body mt-4 font-semibold">Come. Hang. Play. Learn.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/experiences" className="kk-button-dark">Explore Experiences</Link>
            <Link href="/contact" className="kk-button-on-light">Bring KuKa to Your Space</Link>
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="kk-card">
              <h2 className="kk-section-heading">A katta is where something is always cooking.</h2>
              <p className="kk-body mt-5">In Marathi, a katta is a ledge, a step or a neighbourhood corner where people gather to talk, listen, laugh, debate and exchange ideas. No elaborate invitation needed. Just a little time and a willingness to show up.</p>
              <p className="kk-body mt-4">Born in Pune, KultureKatta carries that informal, welcoming spirit into contemporary life — in everyday spaces and beyond.</p>
            </article>
            <article className="kk-card">
              <h2 className="kk-section-heading">Culture is bigger than you think.</h2>
              <p className="kk-body mt-5">Culture is not confined to museums, festivals or performance stages. It lives in how we eat, speak, think, work, play, celebrate and care for one another.</p>
              <p className="kk-body mt-4">We explore the intersections of art, craft, food, music, literature, heritage, science, technology, nature, movement and everyday life. Sometimes that means learning an unfamiliar skill. Sometimes it means seeing something familiar differently.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="kk-section-heading">Why we exist</h2>
            <p className="kk-body mt-5">Cities are full of people, yet meaningful offline connection can be surprisingly hard to find. Busy schedules, distance and a lack of welcoming spaces can get in the way.</p>
            <p className="kk-body mt-4">As technology and automation reshape everyday life, we believe there is particular value in making things with our hands, sharing an unhurried conversation and discovering something together. We embrace technology where it enriches an experience, while making room for presence and human interaction.</p>
          </div>
          <div className="mx-auto mt-7 grid max-w-5xl gap-5 sm:grid-cols-2">
            <article className="kk-card kk-card--compact">
              <h3 className="kk-card-title">Our mission</h3>
              <p className="kk-card-body mt-3">To make participatory culture a meaningful part of everyday life through thoughtfully designed experiences.</p>
            </article>
            <article className="kk-card kk-card--compact">
              <h3 className="kk-card-title">Our vision</h3>
              <p className="kk-card-body mt-3">A world where lifelong learning, cultural exchange and a sense of belonging are woven into how we live.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="kk-section-heading">What we do</h2>
            <p className="kk-body mt-5">We bring together the concept, the right practitioners, materials and spaces to create experiences with intention. Our formats range from hands-on workshops and maker labs to walks, tastings, games, screenings, listening sessions and conversations.</p>
          </div>
          <div className="mx-auto mt-7 grid max-w-5xl gap-5 sm:grid-cols-2">
            {audiences.map(([title, text]) => (
              <article key={title} className="kk-card kk-card--compact">
                <h3 className="kk-card-title">{title}</h3>
                <p className="kk-card-body mt-3">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">What makes a KuKa experience different?</h2>
          <div className="kk-grid-3 mt-7">
            {principles.map(([title, text]) => (
              <article key={title} className="kk-card kk-card--compact">
                <h3 className="kk-card-title">{title}</h3>
                <p className="kk-card-body mt-3">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="kk-section-heading">Culture takes a community.</h2>
            <p className="kk-body mt-5">We bring together the people who practise culture, the spaces that host it and the communities that bring it alive.</p>
          </div>
          <div className="kk-grid-3 mt-7">
            {community.map(([title, text]) => (
              <article key={title} className="kk-card kk-card--compact">
                <h3 className="kk-card-title">{title}</h3>
                <p className="kk-card-body mt-3">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container text-center">
          <h2 className="kk-section-heading">KuKa so far</h2>
          <p className="kk-body mx-auto mt-5 max-w-3xl">From heritage games and pottery to coffee brewing and creative workshops, our gatherings have brought together people, practitioners and spaces across cities.</p>
          <Link href="/moods-and-moments#moments" className="kk-link-dark mt-5">Explore by Moment</Link>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <div className="mx-auto max-w-3xl text-center">
            <IconLead icon="📖 🕯️" label="Our story" align="center" />
            <h2 className="kk-section-heading mt-5">Our story</h2>
            <p className="kk-body mt-5">KultureKatta began in June 2024 with a question: what if culture could be something we lived, rather than something we had to seek out?</p>
          </div>
          <ol className="kk-grid-3 mt-7">
            {story.map(([title, text]) => (
              <li key={title} className="kk-card kk-card--compact">
                <h3 className="kk-card-title">{title}</h3>
                <p className="kk-card-body mt-3">{text}</p>
              </li>
            ))}
          </ol>
          <div className="text-center">
            <p className="kk-body mx-auto mt-6 max-w-3xl">Our ambition is to grow thoughtfully, creating opportunities for cultural discovery and exchange across neighbourhoods and borders.</p>
            <Link href="/our-team" className="kk-link-dark mt-4">Meet Our Team</Link>
          </div>
        </div>
      </section>

      <section className="kk-section-light kk-section-padding">
        <div className="kk-container text-center">
          <h2 className="kk-section-heading">There is more than one way to join a katta.</h2>
          <p className="kk-body mx-auto mt-5 max-w-3xl">Come as a participant. Bring your team or your friends. Share your expertise. Open up your space. Or collaborate with us on something entirely new.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/experiences" className="kk-button-dark">Explore Experiences</Link>
            <Link href="/for-organizations" className="kk-button-on-light">For Organizations</Link>
            <Link href="/private-experiences" className="kk-button-on-light">Private Experiences</Link>
            <Link href="/partner-with-us" className="kk-button-on-light">Partner With KuKa</Link>
          </div>
          <p className="kk-body mt-6 font-semibold">Come. Hang. Play. Learn.</p>
        </div>
      </section>
    </div>
  );
}
