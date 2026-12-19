import type { MetadataRoute } from "next";
import { experienceCategories } from "@/data/experienceCategories";
import { legalPages } from "./legalPages";
import { archivedExperienceHref, getArchiveExperiences, pastExperiencesPath } from "./archiveExperiences";
import { getUpcomingExperiences, kirigamiTermsHref } from "./scheduledExperiences";

type SiteMapLink = Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority"> & {
  title: string;
  href: string;
  comingSoon?: boolean;
};

type SiteMapGroup = {
  title: string;
  icon: string;
  iconLabel: string;
  links: SiteMapLink[];
  wide?: boolean;
};

export const siteMapPage = {
  title: "Site Map",
  href: "/site-map",
  changeFrequency: "monthly",
  priority: 0.5,
} satisfies SiteMapLink;

export function getSiteMapGroups(): SiteMapGroup[] {
  const now = Date.now();
  return [
    {
      title: "KultureKatta",
      icon: "🎪 ☕",
      iconLabel: "KultureKatta",
      links: [
        { title: "Home", href: "/", changeFrequency: "weekly", priority: 1 },
        { title: "About KultureKatta", href: "/about", changeFrequency: "monthly", priority: 0.7 },
        { title: "Our Team", href: "/our-team", changeFrequency: "monthly", priority: 0.7 },
        { title: "Gallery", href: "/gallery", comingSoon: true },
        { title: "Contact KultureKatta", href: "/contact", changeFrequency: "yearly", priority: 0.6 },
        { title: "Partner With Us", href: "/partner-with-us", changeFrequency: "monthly", priority: 0.7 },
      ],
    },
    {
      title: "Experiences",
      icon: "🌀",
      iconLabel: "Explore experiences",
      links: [
        { title: "Explore Experiences", href: "/experiences", changeFrequency: "weekly", priority: 0.9 },
        { title: "Upcoming Experiences", href: "/experiences/upcoming", changeFrequency: "monthly", priority: 0.7 },
        { title: "Past Experiences", href: pastExperiencesPath, changeFrequency: "monthly", priority: 0.7 },
        { title: "Private Experiences", href: "/private-experiences", changeFrequency: "monthly", priority: 0.9 },
        { title: "For Organizations", href: "/for-organizations", changeFrequency: "monthly", priority: 0.9 },
        { title: "Moods & Moments", href: "/moods-and-moments", changeFrequency: "weekly", priority: 0.8 },
      ],
    },
    {
      title: "Experience Categories",
      icon: "🧭 🗂️",
      iconLabel: "KuKa discovery layers",
      wide: true,
      links: [
        ...experienceCategories.map(({ title, href }) => ({
          title,
          href,
          changeFrequency: "monthly" as const,
          priority: 0.8,
        })),
        { title: "Wellness & Slowing Down", href: "/experiences/wellness", changeFrequency: "monthly", priority: 0.8 },
        { title: "Festive & Seasonal Experiences", href: "/experiences/festive", changeFrequency: "monthly", priority: 0.8 },
        { title: "Custom Combination Experiences", href: "/experiences/custom-combination", changeFrequency: "monthly", priority: 0.8 },
      ],
    },
    {
      title: "Experience Archive",
      icon: "📸 🎪",
      iconLabel: "Past KultureKatta experiences",
      links: [
        ...getArchiveExperiences(now).map(({ slug, title }) => ({
          title,
          href: archivedExperienceHref(slug),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
        ...getUpcomingExperiences(now).map(({ title, href }) => ({
          title,
          href,
          changeFrequency: "weekly" as const,
          priority: 0.9,
        })),
        { title: "Kirigami Workshop Terms", href: kirigamiTermsHref, changeFrequency: "monthly", priority: 0.5 },
      ],
    },
    {
      title: "Legal",
      icon: "📚 📜",
      iconLabel: "Legal sections",
      links: legalPages.map(({ title, href }) => ({
        title,
        href,
        changeFrequency: "yearly",
        priority: 0.3,
      })),
    },
  ];
}
