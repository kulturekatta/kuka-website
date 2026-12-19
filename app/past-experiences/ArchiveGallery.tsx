"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { ArchiveExperience } from "../data/archiveExperiences";

type GalleryImage = NonNullable<ArchiveExperience["gallery"]>[number];

export default function ArchiveGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const [active, setActive] = useState<GalleryImage | null>(null);

  return (
    <section className="kk-section-cream kk-section-padding" aria-labelledby={headingId}>
      <div className="kk-container">
        <h2 id={headingId} className="kk-section-heading text-center">{title}</h2>
        <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <button
              key={image.src}
              type="button"
              className="overflow-hidden rounded-2xl border border-black/10 bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kk-accent)]"
              onClick={() => {
                setActive(image);
                dialogRef.current?.showModal();
              }}
              aria-label={`Enlarge ${image.caption ?? image.alt}`}
              aria-haspopup="dialog"
            >
              <div className="relative aspect-[3/2]">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              {image.caption && <span className="block px-4 py-3 text-sm">{image.caption}</span>}
            </button>
          ))}
        </div>
        <dialog
          ref={dialogRef}
          onClose={() => setActive(null)}
          aria-label="Enlarged archive image"
          className="fixed inset-0 m-auto max-h-[92dvh] w-[min(94vw,72rem)] max-w-none overflow-auto rounded-2xl border-0 bg-[var(--kk-dark)] p-3 text-white backdrop:bg-black/75 sm:p-6"
        >
          <div className="flex justify-end">
            <button type="button" className="kk-button-on-dark" onClick={() => dialogRef.current?.close()}>Close image</button>
          </div>
          {active && (
            <figure className="mt-3">
              <div className="relative h-[min(67dvh,48rem)]">
                <Image src={active.src} alt={active.alt} fill sizes="94vw" className="object-contain" />
              </div>
              {active.caption && <figcaption className="mt-3 text-center text-sm">{active.caption}</figcaption>}
            </figure>
          )}
        </dialog>
      </div>
    </section>
  );
}
