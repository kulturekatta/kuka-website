import type { MetadataRoute } from "next";
import { getSiteMapGroups, siteMapPage } from "./data/siteMap";

const BASE_URL = "https://kulturekatta.com";
export const revalidate = 300;

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedPages = getSiteMapGroups()
    .flatMap(({ links }) => links)
    .filter(({ comingSoon }) => !comingSoon);

  return [...publishedPages, siteMapPage].map(({ href, changeFrequency, priority }) => ({
    url: href === "/" ? BASE_URL : `${BASE_URL}${href}`,
    changeFrequency,
    priority,
  }));
}
