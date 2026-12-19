import Link from "next/link";
import { pastExperiencesPath } from "../data/archiveExperiences";

const views = [
  { id: "upcoming", label: "Upcoming Experiences", href: "/experiences/upcoming" },
  { id: "past", label: "Past Experiences", href: pastExperiencesPath },
] as const;

export default function ExperienceScheduleNavigation({ current }: { current: "upcoming" | "past" }) {
  return (
    <nav aria-label="Experience dates" className="mt-7 flex flex-wrap justify-center gap-3">
      {views.map(({ id, href, label }) => (
        <Link
          key={id}
          href={href}
          aria-current={current === id ? "page" : undefined}
          className={current === id ? "kk-button-dark" : "kk-button-on-light"}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
