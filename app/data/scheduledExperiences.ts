export type ScheduledExperience = {
  title: string;
  href: string;
  archiveSlug: string;
  categorySlug: string;
  format: string;
  city: string;
  startsAt: string;
  endsAt: string;
  venue: string;
  description: string;
  image: { src: string; alt: string; caption?: string };
  priceInr?: number;
  minimumAge?: number;
};

export const kirigamiWorkshop = {
  title: "Kirigami Paper Cutting Workshop",
  href: "/experiences/kirigami-paper-cutting-2026-nov",
  archiveSlug: "kirigami-paper-cutting-2026-11-14",
  categorySlug: "workshops",
  format: "Hands-on Workshop",
  city: "Pune",
  startsAt: "2026-11-14T10:00:00+05:30",
  endsAt: "2026-11-14T12:00:00+05:30",
  venue: "QALA Café & Co-works, Baner",
  priceInr: 1750,
  minimumAge: 12,
  description:
    "A hands-on paper-cutting workshop with artist Shruti Amritkar, exploring how to fold, shape, and illuminate paper.",
  image: {
    src: "/images/events/kirigami/lantern-collection.jpg",
    alt: "Examples of illuminated Kirigami paper lanterns",
    caption: "Examples of illuminated paper lanterns by Shruti Amritkar.",
  },
} satisfies ScheduledExperience;

export const kirigamiTermsHref = `${kirigamiWorkshop.href}/terms`;

const scheduledExperiences: readonly ScheduledExperience[] = [kirigamiWorkshop];

export function hasExperienceEnded(experience: ScheduledExperience, now = Date.now()) {
  return Date.parse(experience.endsAt) <= now;
}

function compareStartDates(a: ScheduledExperience, b: ScheduledExperience) {
  return Date.parse(a.startsAt) - Date.parse(b.startsAt);
}

export function getUpcomingExperiences(now = Date.now()) {
  return scheduledExperiences
    .filter((experience) => !hasExperienceEnded(experience, now))
    .sort(compareStartDates);
}

export function getPastExperiences(now = Date.now()) {
  return scheduledExperiences
    .filter((experience) => hasExperienceEnded(experience, now))
    .sort((a, b) => compareStartDates(b, a));
}
