import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import SemanticIcon from "../components/SemanticIcon";
import { getSiteMapGroups, siteMapPage } from "../data/siteMap";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `${siteMapPage.title} | KultureKatta`,
  description: "Browse KultureKatta’s experiences, workshop archive, contact details, and policies.",
  alternates: { canonical: siteMapPage.href },
};

export default function SiteMapPage() {
  return (
    <div className="kk-page-root kk-section-light">
      <div className="kk-container kk-hero-padding">
        <div className="mx-auto max-w-3xl text-center">
          <div aria-hidden="true" className="flex justify-center">
            <SemanticIcon icon="🗺️ 📍" label="Site Map" size="page" />
          </div>
          <h1 className="kk-page-heading mt-6">{siteMapPage.title}</h1>
          <p className="kk-page-intro mt-5">
            Find experiences, revisit past workshops, or get to know KultureKatta.
          </p>
        </div>

        <nav aria-label="Site map" className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2">
          {getSiteMapGroups().map((group) => (
            <section
              key={group.title}
              className={`kk-card kk-card--compact${group.wide ? " md:col-span-2" : ""}`}
            >
              <div aria-hidden="true">
                <SemanticIcon icon={group.icon} label={group.iconLabel} size="card" />
              </div>
              <h2 className="kk-card-title mt-4">{group.title}</h2>
              <ul className={group.wide ? "mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3" : "mt-3"}>
                {group.links.map(({ title, href, comingSoon }) => (
                  <li key={href} className="min-w-0 border-b border-black/10">
                    <Link
                      href={href}
                      className="group flex min-h-11 items-center justify-between gap-3 py-2 hover:text-[var(--kk-accent)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kk-accent)]"
                    >
                      <span className="min-w-0">
                        <span className="underline-offset-4 group-hover:underline">{title}</span>
                        {comingSoon && (
                          <span className="block text-sm text-[var(--kk-text-muted)]">
                            Coming soon
                          </span>
                        )}
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--kk-accent)]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </div>
    </div>
  );
}
