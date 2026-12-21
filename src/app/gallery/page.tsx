import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { GALLERY_IMAGES } from "@/lib/gallery";
import PageHero, { Accent } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Gallery | Agrodakk Foods Ltd",
  description:
    "Inside Agrodakk Foods — our Kitale facility, the team, how we sort and dry African vegetables and chillies, and our finished Kunde, Managu, Saga, Terere and chilli products.",
};

const GALLERY_HERO_IMAGE = "/images/gallery/sorting-fresh-leaves.webp";

export default function GalleryPage() {
  return (
    <main style={{ background: "var(--surface)" }}>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Inside <Accent>Agrodakk.</Accent>
          </>
        }
        description={`Our facility, our people, and every step from fresh leaf to finished pack: ${GALLERY_IMAGES.length} photos from Kitale.`}
        image={GALLERY_HERO_IMAGE}
        imagePosition="center 45%"
        curveColor="#f6f8fc"
        compact
      />

      {/* ── Grid ── */}
      <section className="relative z-10 -mt-10 md:-mt-14 pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <GalleryGrid />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div
            className="rounded-2xl px-8 md:px-12 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
            style={{ background: "#071D57" }}
          >
            <div>
              <h2 className="font-display text-2xl md:text-3xl mb-3" style={{ color: "#F6F8FC" }}>
                Like what you see?
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "#C3CDE3", maxWidth: "440px" }}>
                Order our dried African vegetables and chillies, or talk to us about bulk and export supply.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link
                href="/products"
                className="inline-flex items-center text-sm font-semibold px-7 py-3.5 rounded-lg"
                style={{ background: "#3FAE62", color: "#031645" }}
              >
                Shop Products
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center text-sm font-semibold px-7 py-3.5 rounded-lg"
                style={{ border: "1.5px solid rgba(245,240,232,0.3)", color: "#F6F8FC" }}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
