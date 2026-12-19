"use client";

import Link from "next/link";
import { useState } from "react";

const personalities = [
  { title: "Urban explorer", description: "Take a trail and notice something you usually walk past.", href: "/experiences/walks" },
  { title: "Clay philosopher", description: "Make something imperfect and love it anyway.", href: "/experiences/workshops" },
  { title: "Coffee archaeologist", description: "Discover the stories behind your favourite brew.", href: "/experiences/food" },
  { title: "Bookish goblin", description: "Find a gathering where words take centre stage.", href: "/experiences/words" },
  { title: "Heritage detective", description: "Follow the clues hidden in the history of a place.", href: "/experiences/walks" },
  { title: "Plant parent in training", description: "Try a hands-on experience with the living world.", href: "/experiences/workshops" },
];

export default function CuriousShuffle() {
  const [index, setIndex] = useState(0);
  const personality = personalities[index];

  const shuffle = () => {
    const next = Math.floor(Math.random() * (personalities.length - 1));
    setIndex((current) => (next >= current ? next + 1 : next));
  };

  return (
    <section id="curiosity-generator" className="kk-section-light kk-section-padding scroll-mt-32">
      <div className="kk-container">
        <div className="kk-panel mx-auto max-w-3xl text-center">
          <h2 className="kk-section-heading">Tiny Chaos Machine</h2>
          <p className="kk-body mt-4">For days when you want life to feel a little less copy-paste.</p>
          <button type="button" className="kk-button-dark mt-6" onClick={shuffle}>
            Shuffle my curiosity
          </button>
          <div className="mt-7 rounded-2xl border border-black/10 bg-white p-5">
            <div aria-live="polite" aria-atomic="true">
              <p className="kk-card-meta">Today’s possible personality</p>
              <h3 className="kk-card-title mt-2">{personality.title}</h3>
              <p className="kk-body mt-3">{personality.description}</p>
            </div>
            <Link href={personality.href} className="kk-link-dark mt-3">
              Explore related experiences
            </Link>
          </div>
          <p className="kk-card-meta mt-5">
            Possible side effects: sudden hobbies, better weekends and the occasional urge to say, “You had to be there.”
          </p>
        </div>
      </div>
    </section>
  );
}
