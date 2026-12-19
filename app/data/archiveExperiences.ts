import { experienceCategories } from "@/data/experienceCategories";
import historicalExperienceData from "./historicalExperiences.json";
import { getPastExperiences, kirigamiTermsHref, kirigamiWorkshop } from "./scheduledExperiences";

export const pastExperiencesPath = "/past-experiences";

type ArchiveImage = {
  src: string;
  alt: string;
  caption?: string;
};

type Facilitator = {
  name: string;
  bio?: string;
  image?: ArchiveImage;
};

type ArchiveEditorial = {
  story?: string[];
  highlights?: string[];
  facilitators?: Facilitator[];
  galleryTitle?: string;
  gallery?: ArchiveImage[];
  originalCreative?: ArchiveImage;
  video?: { src: string; title: string; captions?: string };
  termsHref?: string;
  attendance?: number;
};

export type ArchiveExperience = ArchiveEditorial & {
  slug: string;
  title: string;
  date: string;
  city: string;
  venue?: string;
  categorySlug: string;
  format: string;
  description: string;
  durationMinutes?: number;
  image?: ArchiveImage;
  originalHref?: string;
};

const historicalExperiences: readonly ArchiveExperience[] = historicalExperienceData;

const kirigamiMedia = "/images/events/kirigami";
const workshopEditorial: Readonly<Record<string, ArchiveEditorial>> = {
  [kirigamiWorkshop.archiveSlug]: {
    story: [
      "This morning workshop at QALA in Baner explored kirigami, which uses both cutting and folding to give paper shape and depth. The session centred on illuminated miniature scenes, where light reveals the silhouettes cut into the paper.",
      "Paper artist Shruti Amritkar guided the session. The workshop kit included printed designs, a cutting mat and a precision cutter, along with a base and an LED light for assembling the lantern.",
    ],
    highlights: [
      "Explored how cuts and folds turn flat paper into a three-dimensional scene.",
      "Worked with printed designs, a cutting mat and a precision cutter.",
      "Used an LED light to see how illumination changes the cut-paper silhouettes.",
    ],
    facilitators: [{
      name: "Shruti Amritkar",
      bio: "An architect and product designer by profession, Shruti began Art_de_papier in 2019 to explore paper cutting and folding. Her work brings architectural detail and a love of handmade design to paper art.",
      image: { src: `${kirigamiMedia}/shruti.jpg`, alt: "Portrait of paper artist Shruti Amritkar" },
    }],
    galleryTitle: "Examples of Shruti’s paper lanterns",
    gallery: [
      { src: `${kirigamiMedia}/lantern-village.jpg`, alt: "Glowing paper lantern with winter village silhouettes", caption: "Winter village design" },
      { src: `${kirigamiMedia}/lantern-forest.jpg`, alt: "Illuminated paper lantern with cut-out trees", caption: "Forest design" },
      { src: `${kirigamiMedia}/lantern-sleigh.jpg`, alt: "A sleigh silhouette cut into an illuminated paper lantern", caption: "Sleigh design" },
    ],
    termsHref: kirigamiTermsHref,
  },
};

export function getArchiveExperiences(now = Date.now()): ArchiveExperience[] {
  const completed = getPastExperiences(now).map((experience): ArchiveExperience => ({
    ...workshopEditorial[experience.archiveSlug],
    slug: experience.archiveSlug,
    title: experience.title,
    date: experience.startsAt.slice(0, 10),
    venue: experience.venue,
    city: experience.city,
    categorySlug: experience.categorySlug,
    format: experience.format,
    description: experience.description,
    image: experience.image,
    durationMinutes: (Date.parse(experience.endsAt) - Date.parse(experience.startsAt)) / 60_000,
    originalHref: experience.href,
  }));

  return [...historicalExperiences, ...completed].sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
}

export function archivedExperienceHref(slug: string) {
  return `${pastExperiencesPath}/${slug}`;
}

export function archiveCategoryLabel(slug: string) {
  return experienceCategories.find((category) => category.slug === slug)?.title ?? slug;
}

const archiveDateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatArchiveDate(date: string) {
  return archiveDateFormat.format(new Date(`${date}T00:00:00Z`));
}
