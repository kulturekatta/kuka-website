import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import IconLead from "../components/IconLead";

export const metadata: Metadata = {
  title: "Our Team | KultureKatta",
  description:
    "Meet the small, curious team behind KultureKatta — Vidula, Anwesha, and Neha.",
  alternates: {
    canonical: "/our-team",
  },
};

const creativeTeam = [
  {"name":"Anwesha","role":"Visual Content Designer","bio":"Anwesha brings KuKa’s stories to life through branding, social media and creative content. Growing up in Santiniketan shaped her appreciation of the connections between art, literature, music and everyday life. She enjoys building visual identities and exploring meaningful design systems, drawing inspiration from Satyajit Ray and contemporary designers. Outside design, she loves exploring how travel, people and places shape the way we see and create.","image":"/images/team/anwesha.webp"},
  {"name":"Neha Murumkar","role":"Visual Content Designer","bio":"Neha translates ideas and experiences into visual communication, with an eye for typography, colour, packaging and composition. Inspired by culturally rooted storytelling and Sabyasachi Mukherjee, she enjoys contemporary design with a sense of heritage. Beyond work, she is drawn to travel, photography, history and architecture. Her ideal Katta? Good food, hands-on creativity, meaningful conversation and very few screens.","image":"/images/team/neha.webp"},
];

export default function OurTeamPage() {
  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="👥 ✨" label="Our Team" size="page" align="center" />
          <p className="kk-page-label mt-6">Our Team</p>
          <h1 className="kk-page-heading mx-auto mt-5 max-w-4xl">The humans behind the Katta.</h1>
          <p className="kk-page-intro mx-auto mt-6 max-w-3xl">
            A small team with a suspiciously large number of ideas, cultural rabbit holes and things we want to try.
          </p>
        </div>
      </section>

      <section className="kk-section-light pb-14">
        <div className="kk-container">
          <article className="kk-card">
            <div className="grid items-start gap-7 md:grid-cols-[minmax(0,16rem)_1fr] lg:gap-10">
              <Image
                src="/images/team/vidula.webp"
                alt="Vidula, Founder and Chief Curiosity Instigator at KultureKatta"
                width={900}
                height={1600}
                sizes="(min-width: 768px) 256px, 100vw"
                className="mx-auto aspect-[3/4] w-full max-w-64 rounded-2xl object-cover object-top md:mx-0"
              />
              <div>
                <h2 className="kk-section-heading">Vidula</h2>
                <p className="mt-2 font-semibold">Founder &amp; Chief Curiosity Instigator</p>
                <div className="mt-5 space-y-4">
                  <p className="kk-body">Vidula has never been particularly good at being interested in just one thing. A musician, writer, traveller and entrepreneur, she is drawn to folk traditions, philosophy, nature, cities and the wonderfully strange things humans do.</p>
                  <p className="kk-body">At KultureKatta, she connects ideas that don’t obviously belong together, develops experiences and turns the question “What if we tried this?” into something people can participate in. Her entrepreneurial and creative interests come together in the way she shapes KuKa’s direction.</p>
                  <p className="kk-body">Away from work, you’ll probably find her singing, writing, walking towards a mountain, hunting for a brilliant film or book, or being reminded by her cat who really runs the organization.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container">
          <h2 className="kk-section-heading text-center">Creative team</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {creativeTeam.map(({ name, role, image, bio }) => (
              <article key={name} className="kk-card kk-card--compact">
                <div className="grid items-start gap-5 sm:grid-cols-[8rem_1fr]">
                  <Image
                    src={image}
                    alt={name}
                    width={320}
                    height={400}
                    sizes="128px"
                    className="aspect-[4/5] w-32 rounded-2xl object-cover object-top"
                  />
                  <div>
                    <h3 className="kk-card-title">{name}</h3>
                    <p className="mt-1 font-semibold">{role}</p>
                    <p className="kk-card-body mt-4">{bio}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/about" className="kk-button-on-light">About KultureKatta</Link>
            <Link href="/contact" className="kk-button-dark">Say hello</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
