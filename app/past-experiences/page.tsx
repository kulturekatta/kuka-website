import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import IconLead from "../components/IconLead";
import SemanticIcon from "../components/SemanticIcon";
import {
  archiveCategoryLabel,
  archivedExperienceHref,
  formatArchiveDate,
  getArchiveExperiences,
  pastExperiencesPath,
  type ArchiveExperience,
} from "../data/archiveExperiences";
import ExperienceScheduleNavigation from "../experiences/ExperienceScheduleNavigation";

export const metadata: Metadata = {
  title: "The Katta Archives | Past Experiences | KultureKatta",
  description: "Explore our journey through culture, curiosity and community. Browse past KultureKatta experiences by year, month, category, city or format.",
  alternates: { canonical: pastExperiencesPath },
};

const monthFormat = new Intl.DateTimeFormat("en-IN", { month: "long", timeZone: "UTC" });
const months = Array.from({ length: 12 }, (_, index) => ({
  value: String(index + 1).padStart(2, "0"),
  label: monthFormat.format(new Date(Date.UTC(2000, index, 1))),
}));
const fieldClass = "mt-2 block min-h-11 w-full min-w-0 rounded-xl border border-black/20 bg-white px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kk-accent)]";

type FilterOption = { value: string; label: string };
type SearchParams = Record<string, string | string[] | undefined>;

function filterValue(value: SearchParams[string], limit = 120) {
  return (typeof value === "string" ? value : (value?.[0] ?? "")).trim().slice(0, limit);
}

function filterOptions(values: string[], current: string, label = (value: string) => value): FilterOption[] {
  const choices = [...new Set(values)];
  if (current && !choices.includes(current)) choices.push(current);
  return choices.map((value) => ({ value, label: label(value) }));
}

function ArchiveSelect({
  name,
  label,
  placeholder,
  value,
  options,
}: {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  options: FilterOption[];
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={`archive-${name}`} className="block font-semibold">{label}</label>
      <select id={`archive-${name}`} name={name} defaultValue={value} className={fieldClass}>
        <option value="">{placeholder}</option>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </div>
  );
}

function groupChronologically(experiences: ArchiveExperience[]) {
  const years = new Map<string, Map<string, ArchiveExperience[]>>();
  for (const experience of experiences) {
    const [year, month] = experience.date.split("-");
    const groupedMonths = years.get(year) ?? new Map<string, ArchiveExperience[]>();
    const entries = groupedMonths.get(month) ?? [];
    entries.push(experience);
    groupedMonths.set(month, entries);
    years.set(year, groupedMonths);
  }
  return years;
}

function ArchiveCard({ experience }: { experience: ArchiveExperience }) {
  return (
    <article className="kk-card kk-card--compact">
      {experience.image ? (
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
          <Image
            src={experience.image.src}
            alt={experience.image.alt}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-[3/2] items-center justify-center rounded-2xl bg-[var(--kk-background)]" aria-hidden="true">
          <SemanticIcon icon="📸" label="Archive" size="section" />
        </div>
      )}
      <p className="kk-card-meta mt-4">{archiveCategoryLabel(experience.categorySlug)}</p>
      <h4 className="kk-card-title mt-2">{experience.title}</h4>
      <p className="kk-card-meta mt-3">
        <time dateTime={experience.date}>{formatArchiveDate(experience.date)}</time>
        {" · "}{[experience.venue, experience.city].filter(Boolean).join(", ")}
      </p>
      <p className="kk-card-body mt-3 flex-1">{experience.description}</p>
      <Link
        href={archivedExperienceHref(experience.slug)}
        aria-label={`Explore experience: ${experience.title}`}
        className="kk-link-dark mt-4 self-start"
      >
        Explore experience
      </Link>
    </article>
  );
}

export default async function PastExperiencesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = filterValue(params.q);
  const yearInput = filterValue(params.year, 12);
  const monthInput = filterValue(params.month, 12);
  const year = /^\d{4}$/.test(yearInput) ? yearInput : "";
  const month = /^(0?[1-9]|1[0-2])$/.test(monthInput) ? monthInput.padStart(2, "0") : "";
  const category = filterValue(params.category);
  const city = filterValue(params.city);
  const format = filterValue(params.format);
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const experiences = getArchiveExperiences();
  const filtered = experiences.filter((experience) => {
    if (year && experience.date.slice(0, 4) !== year) return false;
    if (month && experience.date.slice(5, 7) !== month) return false;
    if (category && experience.categorySlug !== category) return false;
    if (city && experience.city !== city) return false;
    if (format && experience.format !== format) return false;
    const searchableText = [
      experience.title,
      experience.description,
      experience.city,
      experience.venue,
      experience.format,
      archiveCategoryLabel(experience.categorySlug),
      ...(experience.facilitators?.map(({ name }) => name) ?? []),
    ].join(" ").toLowerCase();
    return terms.every((term) => searchableText.includes(term));
  });
  const periods = groupChronologically(filtered);
  const hasFilters = Boolean(query || year || month || category || city || format);

  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container text-center">
          <IconLead icon="📸 🎪" label="Past KultureKatta experiences" size="page" align="center" />
          <p className="kk-page-label mt-6">Past Experiences</p>
          <h1 className="kk-page-heading mt-5">The Katta Archives</h1>
          <p className="kk-page-intro mx-auto mt-6 max-w-3xl">
            Explore our journey through culture, curiosity and community.
          </p>
          <ExperienceScheduleNavigation current="past" />
        </div>
      </section>

      <section className="kk-section-cream pb-16 md:pb-24" aria-label="Browse the archive">
        <div className="kk-container">
          <form action={pastExperiencesPath} method="get" role="search" aria-label="Search the archive" className="kk-panel mx-auto max-w-6xl text-left">
            <label className="block font-semibold">
              Search past experiences
              <input name="q" type="search" maxLength={120} defaultValue={query} placeholder="Try kirigami, Pune or an artist’s name" className={fieldClass} />
            </label>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <ArchiveSelect name="year" label="Year" placeholder="All years" value={year} options={filterOptions(experiences.map(({ date }) => date.slice(0, 4)), year)} />
              <ArchiveSelect name="month" label="Month" placeholder="All months" value={month} options={months} />
              <ArchiveSelect name="category" label="Category" placeholder="All categories" value={category} options={filterOptions(experiences.map(({ categorySlug }) => categorySlug), category, archiveCategoryLabel)} />
              <ArchiveSelect name="city" label="City" placeholder="All cities" value={city} options={filterOptions(experiences.map(({ city }) => city), city)} />
              <ArchiveSelect name="format" label="Experience type" placeholder="All formats" value={format} options={filterOptions(experiences.map(({ format }) => format), format)} />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button type="submit" className="kk-button-dark">Apply filters</button>
              {hasFilters && <Link href={pastExperiencesPath} className="kk-link-dark">Reset filters</Link>}
            </div>
          </form>

          <div className="mx-auto mt-10 max-w-6xl">
            <p className="kk-small-text">
              {filtered.length} {filtered.length === 1 ? "experience" : "experiences"}
            </p>
            {periods.size > 0 ? (
              <div className="mt-5 space-y-10">
                {[...periods].map(([groupYear, groupedMonths]) => (
                  <section key={groupYear} aria-labelledby={`archive-year-${groupYear}`}>
                    <h2 id={`archive-year-${groupYear}`} className="kk-section-heading text-center">{groupYear}</h2>
                    <div className="mt-6 space-y-8">
                      {[...groupedMonths].map(([groupMonth, entries]) => (
                        <section key={groupMonth} aria-labelledby={`archive-month-${groupYear}-${groupMonth}`}>
                          <h3 id={`archive-month-${groupYear}-${groupMonth}`} className="kk-card-title text-center">
                            {months.find(({ value }) => value === groupMonth)?.label}
                          </h3>
                          <div className={entries.length === 1 ? "mx-auto mt-4 max-w-md" : "mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>
                            {entries.map((experience) => <ArchiveCard key={experience.slug} experience={experience} />)}
                          </div>
                        </section>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="kk-panel mt-5 text-center">
                <h2 className="kk-card-title">{hasFilters ? "No experiences match these filters." : "The archive is growing."}</h2>
                <p className="kk-body mt-3">
                  {hasFilters ? "Try a different search or clear the filters." : "Past experiences will appear here as they are added."}
                </p>
                {hasFilters && <Link href={pastExperiencesPath} className="kk-button-on-light mt-5">View all past experiences</Link>}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
