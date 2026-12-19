import Image from "next/image";
import Link from "next/link";
import type { ScheduledExperience } from "../data/scheduledExperiences";

const experienceDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "Asia/Kolkata",
});

const experienceTime = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

const ticketPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ScheduledExperienceCard({
  experience,
  heading: Heading = "h2",
  layout = "horizontal",
}: {
  experience: ScheduledExperience;
  heading?: "h2" | "h3";
  layout?: "horizontal" | "stacked";
}) {
  const starts = new Date(experience.startsAt);
  const ends = new Date(experience.endsAt);
  const stacked = layout === "stacked";

  return (
    <article className="kk-card">
      <div className={stacked ? "grid gap-5" : "grid items-center gap-6 md:grid-cols-[2fr_3fr] md:gap-9"}>
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
          <Image
            src={experience.image.src}
            alt={experience.image.alt}
            fill
            sizes={stacked ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 40vw, 100vw"}
            className="object-cover"
          />
        </div>
        <div>
          <Heading className="kk-card-title">{experience.title}</Heading>
          <p className="kk-card-meta mt-3">
            <time dateTime={experience.startsAt}>
              {experienceDate.format(starts)}
            </time>
            {" · "}{experienceTime.formatRange(starts, ends)}
            {" · "}
            {experience.venue}, {experience.city}
          </p>
          <p className="kk-body mt-4">{experience.description}</p>
          {(experience.priceInr !== undefined || experience.minimumAge !== undefined) && (
            <p className="kk-card-meta mt-3">
              {[
                experience.priceInr !== undefined ? ticketPrice.format(experience.priceInr) : null,
                experience.minimumAge !== undefined ? `Ages ${experience.minimumAge}+` : null,
              ].filter(Boolean).join(" · ")}
            </p>
          )}
          <Link
            href={experience.href}
            aria-label={`View Experience: ${experience.title}`}
            className="mt-4 inline-flex min-h-11 items-center font-semibold text-[var(--kk-text)] underline underline-offset-4 hover:text-[var(--kk-accent)]"
          >
            View Experience
          </Link>
        </div>
      </div>
    </article>
  );
}
