import type { Metadata } from "next";
import SemanticIcon from "../components/SemanticIcon";

export const metadata: Metadata = {
  title: "Gallery | KultureKatta",
  description: "Photos from past KultureKatta workshops, walks, and gatherings.",
  alternates: { canonical: "/gallery" },
  robots: { index: false, follow: true },
};

export default function GalleryPage() {
  return (
    <div className="kk-page-root kk-section-light">
      <section className="kk-hero-padding">
        <div className="kk-container text-center">
          <div className="mb-6 flex justify-center">
            <SemanticIcon icon="🖼️" label="Gallery" size="page" />
          </div>
          <p className="kk-page-label">Coming soon</p>
          <h1 className="kk-page-heading mt-6">Gallery</h1>
          <p className="kk-page-intro mx-auto mt-6 max-w-2xl">
            We’re putting together photos from past Kattas, including workshops,
            walks, and gatherings.
          </p>
        </div>
      </section>
    </div>
  );
}
