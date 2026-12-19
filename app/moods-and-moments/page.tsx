import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import IconLead from "../components/IconLead";
import SemanticIcon from "../components/SemanticIcon";

export const metadata: Metadata = {
  title: "Moods & Moments | KultureKatta",
  description: "Discover KultureKatta experiences inspired by how you feel, the seasons, cultural calendars and the time you have.",
  alternates: { canonical: "/moods-and-moments" },
};

type DiscoveryCard = {
  title: string;
  icon: string;
  href: string;
  description: string;
};

const moods: DiscoveryCard[] = [
  {
    title: "Feeling creative",
    icon: "🎨",
    href: "/experiences/workshops",
    description: "Make something with your hands, from paper and textiles to clay.",
  },
  {
    title: "Feeling adventurous",
    icon: "🥾",
    href: "/experiences/walks",
    description: "Explore a new neighbourhood, a heritage route or a nature trail.",
  },
  {
    title: "Feeling curious",
    icon: "💡",
    href: "/experiences/talks",
    description: "Follow a question into a talk, salon or conversation.",
  },
  {
    title: "Craving connection",
    icon: "🤝",
    href: "/experiences",
    description: "Find a gathering where you can share an experience and meet people.",
  },
  {
    title: "Seeking stillness",
    icon: "🌿",
    href: "/experiences/wellness",
    description: "Make room for quiet, nature and mindful making.",
  },
  {
    title: "Feeling playful",
    icon: "🎲",
    href: "/experiences/games",
    description: "Get together for games, puzzles and friendly challenges.",
  },
  {
    title: "Wanting to disconnect",
    icon: "📵",
    href: "/experiences/wellness",
    description: "Step away from your screen with something hands-on or outdoors.",
  },
  {
    title: "Seeking inspiration",
    icon: "🎬",
    href: "/experiences/stories",
    description: "Find a fresh perspective through film, performance or storytelling.",
  },
];

const moreMoods = [
  { title: "I want to move", href: "/experiences/movement" },
  { title: "I want to awaken my senses", href: "/experiences/food" },
  { title: "I want to celebrate", href: "/experiences/festive" },
  { title: "I want to make a difference", href: "/for-organizations" },
  { title: "Surprise me", href: "/experiences#curiosity-generator" },
];

const moments: DiscoveryCard[] = [
  {
    title: "Rainy afternoons",
    icon: "☔",
    href: "/experiences/workshops",
    description: "Browse creative workshops for a few hours indoors.",
  },
  {
    title: "Winter mornings",
    icon: "🌅",
    href: "/experiences/walks",
    description: "Explore walking routes for a cool morning outdoors.",
  },
  {
    title: "Summer evenings",
    icon: "🎵",
    href: "/experiences/sound",
    description: "Find music, sound and listening experiences.",
  },
  {
    title: "Festivals & celebrations",
    icon: "🎊",
    href: "/experiences/festive",
    description: "Discover ways to gather around cultural traditions and shared occasions.",
  },
  {
    title: "Long weekends",
    icon: "🧭",
    href: "/experiences/walks",
    description: "Browse trails and walks when you have a little longer to explore.",
  },
  {
    title: "Full moon nights",
    icon: "🌕",
    href: "/contact",
    description: "Ask us what might be possible for a gathering under the night sky.",
  },
  {
    title: "A few hours to spare",
    icon: "⏳",
    href: "/experiences/upcoming",
    description: "See what’s on the calendar when you have a free hour or afternoon.",
  },
  {
    title: "Seasonal wonders",
    icon: "🍂",
    href: "/experiences/walks",
    description: "Explore routes shaped by the changing seasons and the natural world.",
  },
];

function DiscoveryCards({ cards }: { cards: DiscoveryCard[] }) {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ title, icon, href, description }) => (
        <Link key={title} href={href} className="kk-card kk-card--compact kk-card--interactive">
          <span aria-hidden="true">
            <SemanticIcon icon={icon} label={title} size="card" />
          </span>
          <h3 className="kk-card-title mt-4">{title}</h3>
          <p className="kk-card-body mt-2">{description}</p>
          <span className="mt-auto flex justify-end pt-4 text-[var(--kk-accent)]" aria-hidden="true">
            <ArrowRight size={18} />
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function MoodsAndMomentsPage() {
  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="🌈 🌦️" label="Moods and Moments" size="page" align="center" />
          <p className="kk-page-label mt-6">Moods &amp; Moments</p>
          <h1 className="kk-page-heading mx-auto mt-5 max-w-5xl">How you feel. What life brings.</h1>
          <p className="kk-page-intro mx-auto mt-6 max-w-3xl">
            Sometimes it&apos;s your mood. Sometimes it&apos;s the weather, the season, or an unexpected afternoon to yourself. Discover experiences that meet you where you are.
          </p>
          <nav aria-label="Explore Moods and Moments" className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#moods" className="kk-button-dark">Explore by Mood</a>
            <a href="#moments" className="kk-button-on-light">Explore by Moment</a>
          </nav>
        </div>
      </section>

      <section id="moods" className="kk-section-cream kk-section-padding scroll-mt-16" aria-labelledby="moods-heading">
        <div className="kk-container">
          <div className="text-center">
            <IconLead icon="🌈" label="Explore by mood" align="center" />
            <h2 id="moods-heading" className="kk-section-heading mt-5">Explore by Mood</h2>
            <p className="kk-body-large mt-4">What do you feel like doing?</p>
          </div>
          <DiscoveryCards cards={moods} />
          <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-3">
            {moreMoods.map(({ title, href }) => (
              <li key={title}><Link href={href} className="kk-link-dark">{title}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="moments" className="kk-section-light kk-section-padding scroll-mt-16" aria-labelledby="moments-heading">
        <div className="kk-container">
          <div className="mx-auto max-w-3xl text-center">
            <IconLead icon="🌦️" label="Explore by moment" align="center" />
            <p className="kk-section-label mt-5">Moments · Seasons · Rhythms</p>
            <h2 id="moments-heading" className="kk-section-heading mt-5">Explore by Moment</h2>
            <p className="kk-body-large mt-4">What does this moment call for?</p>
            <p className="kk-body mt-4">
              A rainy afternoon. A winter morning. A festive weekend. A full moon.
              An unexpected hour to yourself.
            </p>
            <p className="kk-body mt-4">
              Discover experiences inspired by the seasons, the natural world,
              cultural calendars and the little windows of time that life offers.
            </p>
          </div>
          <DiscoveryCards cards={moments} />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/experiences" className="kk-button-on-light">Explore Experiences</Link>
            <Link href="/contact" className="kk-button-dark">Ask KuKa to Curate</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
