import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  archiveCategoryLabel,
  archivedExperienceHref,
  formatArchiveDate,
  getArchiveExperiences,
  pastExperiencesPath,
} from "../../data/archiveExperiences";
import ArchiveGallery from "../ArchiveGallery";

type DetailProps = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export function generateStaticParams() {
  return getArchiveExperiences().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DetailProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = getArchiveExperiences().find((item) => item.slug === slug);
  if (!experience) notFound();

  const title = `${experience.title} · ${formatArchiveDate(experience.date)} | KultureKatta`;
  const href = archivedExperienceHref(slug);
  return {
    title,
    description: experience.description,
    alternates: { canonical: href },
    openGraph: {
      title,
      description: experience.description,
      url: href,
      ...(experience.image && { images: [{ url: experience.image.src, alt: experience.image.alt }] }),
    },
  };
}

export default async function ArchiveExperiencePage({ params }: DetailProps) {
  const { slug } = await params;
  const experiences = getArchiveExperiences();
  const experience = experiences.find((item) => item.slug === slug);
  if (!experience) notFound();

  const related = experiences.filter(
    (item) => item.slug !== slug && item.categorySlug === experience.categorySlug,
  ).slice(0, 3);
  const duration = experience.durationMinutes;
  const facts = [
    { label: "Date", value: <time dateTime={experience.date}>{formatArchiveDate(experience.date)}</time> },
    { label: "City", value: experience.city },
    { label: "Venue", value: experience.venue },
    { label: "Facilitator", value: experience.facilitators?.map(({ name }) => name).join(", ") },
    { label: "Duration", value: duration ? `${duration} minutes` : undefined },
    { label: "Participants", value: experience.attendance },
  ];

  return (
    <div className="kk-page-root kk-site-bg min-h-screen">
      <section className="kk-section-light kk-hero-padding">
        <div className="kk-container">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="kk-small-text flex flex-wrap items-center gap-2">
              <li><Link href="/" className="underline underline-offset-4">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={pastExperiencesPath} className="underline underline-offset-4">Past Experiences</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{experience.title}</li>
            </ol>
          </nav>
          <div className="text-center">
            <p className="kk-section-label">{archiveCategoryLabel(experience.categorySlug)} · {experience.format}</p>
            <h1 className="kk-page-heading mx-auto mt-5 max-w-5xl">{experience.title}</h1>
            <p className="kk-page-intro mx-auto mt-5 max-w-3xl">{experience.description}</p>
          </div>
          {experience.image && (
            <figure className="mx-auto mt-8 max-w-5xl">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem]">
                <Image
                  src={experience.image.src}
                  alt={experience.image.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover"
                />
              </div>
              {experience.image.caption && <figcaption className="kk-small-text mt-2 text-center">{experience.image.caption}</figcaption>}
            </figure>
          )}
          <dl className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facts.filter(({ value }) => value !== undefined && value !== "").map(({ label, value }) => (
              <div key={label} className="rounded-2xl border border-black/10 bg-white p-4">
                <dt className="kk-card-meta">{label}</dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {(experience.story?.length || experience.highlights?.length) ? (
        <section className="kk-section-cream kk-section-padding">
          <div className="kk-container">
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
              {experience.story?.length ? (
                <div>
                  <h2 className="kk-section-heading">The Experience</h2>
                  {experience.story.map((paragraph) => <p key={paragraph} className="kk-body mt-4">{paragraph}</p>)}
                </div>
              ) : null}
              {experience.highlights?.length ? (
                <div className="kk-panel">
                  <h2 className="kk-card-title">What We Did</h2>
                  <ul className="kk-body mt-4 list-disc space-y-3 pl-5">
                    {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {experience.gallery?.length ? (
        <ArchiveGallery images={experience.gallery} title={experience.galleryTitle ?? "Moments from the Katta"} />
      ) : null}

      {experience.video && (
        <section className="kk-section-light kk-section-padding">
          <div className="kk-container">
            <h2 className="kk-section-heading text-center">{experience.video.title}</h2>
            <video controls preload="none" className="mx-auto mt-7 block w-full max-w-4xl rounded-2xl" poster={experience.image?.src} src={experience.video.src} aria-label={experience.video.title}>
              {experience.video.captions && <track kind="captions" src={experience.video.captions} srcLang="en" label="English" />}
            </video>
          </div>
        </section>
      )}

      {experience.facilitators?.length ? (
        <section className="kk-section-light kk-section-padding">
          <div className="kk-container">
            <h2 className="kk-section-heading text-center">
              {experience.facilitators.length === 1 ? "Meet the Artist" : "Meet the Facilitators"}
            </h2>
            <div className="mx-auto mt-7 grid max-w-4xl gap-5">
              {experience.facilitators.map(({ name, bio, image }) => (
                <article key={name} className="kk-panel flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  {image && (
                    <Image src={image.src} alt={image.alt} width={160} height={160} className="aspect-square w-40 shrink-0 rounded-2xl object-cover" />
                  )}
                  <div>
                    <h3 className="kk-card-title">{name}</h3>
                    {bio && <p className="kk-body mt-3">{bio}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {experience.originalCreative && (
        <ArchiveGallery title="The Original Creative" images={[experience.originalCreative]} />
      )}

      {related.length > 0 && (
        <section className="kk-section-cream kk-section-padding">
          <div className="kk-container text-center">
            <h2 className="kk-section-heading">Related Experiences</h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-4">
              {related.map((item) => (
                <li key={item.slug}><Link className="kk-link-dark" href={archivedExperienceHref(item.slug)}>{item.title}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="kk-section-cream kk-section-padding">
        <div className="kk-container text-center">
          <h2 className="kk-section-heading">Bring this experience to your people.</h2>
          <p className="kk-body mt-4">We can curate a similar experience for your team, family, friends or community.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/private-experiences#private-enquiry" className="kk-button-dark">Request a Similar Experience</Link>
            <Link href="/for-organizations#organization-inquiry" className="kk-button-on-light">For Organizations</Link>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-5">
            <Link href={pastExperiencesPath} className="kk-link-dark">Back to the Archives</Link>
            {experience.originalHref && <Link href={experience.originalHref} className="kk-link-dark">Original event information</Link>}
            {experience.termsHref && <Link href={experience.termsHref} className="kk-link-dark">Workshop terms</Link>}
          </div>
        </div>
      </section>
    </div>
  );
}
