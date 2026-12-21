"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import LeafMark from "@/components/brand/LeafMark";

// Add/remove slides here. `label` shows in the slide switcher.
const HERO_SLIDES = [
  { src: "/images/gallery/sorting-fresh-leaves.webp", alt: "Staff hand-sorting fresh leaves before drying", position: "center center", label: "Hand-sorted" },
  { src: "/images/gallery/mixed-vegetable-packs.webp", alt: "Packs of dried African vegetables", position: "center center", label: "Packed dried vegetables" },
  { src: "/uploads/flake_powder_b46ce65d04.png", alt: "Packs of dried African chillies", position: "center 60%", label: "Packed Chillies" },
];

const SLIDE_INTERVAL_MS = 6000;

const PRODUCT_CHIPS = ["Kunde", "Managu", "Saga", "Terere", "Chillies"];

export default function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % HERO_SLIDES.length), SLIDE_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="relative overflow-hidden" style={{ background: "var(--navy-950)" }}>
      {/* ── Background slideshow ── */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className="absolute inset-0 w-full h-full object-cover ease-out"
            style={{
              objectPosition: slide.position,
              opacity: i === active ? 1 : 0,
              transform: i === active ? "scale(1.07)" : "scale(1)",
              transitionProperty: "opacity, transform",
              transitionDuration: i === active ? `1200ms, ${SLIDE_INTERVAL_MS + 1500}ms` : "1200ms, 1200ms",
            }}
          />
        ))}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(3,22,69,0.95) 0%, rgba(5,40,124,0.82) 42%, rgba(5,40,124,0.25) 75%, rgba(3,22,69,0.15) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{ background: "linear-gradient(to top, rgba(3,22,69,0.7), transparent)" }}
        />
      </div>

      {/* Large faint leaf mark */}
      <LeafMark
        className="absolute -right-24 top-16 w-[620px] opacity-[0.06] pointer-events-none hidden lg:block"
        leafColor="#ffffff"
        stemColor="#ffffff"
      />

      {/* ── Content ── */}
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-24 md:pt-32 pb-48 md:pb-56 grid lg:grid-cols-12 gap-12 items-end min-h-[88vh]">
        <div className="lg:col-span-7">
          <div
            className="inline-flex items-center gap-2.5 rounded-full pl-1.5 pr-4 py-1.5 mb-8"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", backdropFilter: "blur(8px)" }}
          >
            <span className="flex items-center justify-center w-7 h-7 rounded-full" style={{ background: "var(--green)" }}>
              <LeafMark className="w-4 h-4" leafColor="#ffffff" stemColor="#ffffff" />
            </span>
            <span className="text-xs font-semibold tracking-wide" style={{ color: "#dde5f5" }}>
              Dried Vegetables & Chillies · Kitale, Kenya
            </span>
          </div>

          <h1
            className="leading-[1.02] mb-7"
            style={{ fontSize: "clamp(2.7rem, 6.2vw, 5.4rem)", color: "#ffffff", letterSpacing: "-0.035em" }}
          >
            Connecting Kenyan farms to{" "}
            <span className="italic" style={{ color: "var(--green-400)" }}>
              global tables.
            </span>
          </h1>

          <p className="text-lg leading-relaxed mb-10 max-w-xl" style={{ color: "rgba(221,229,245,0.85)" }}>
            Kunde, Managu, Saga, Terere and chillies, sourced from smallholder farmers, carefully dried
            and packed to keep their nutrients for kitchens at home and abroad.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full font-semibold text-sm px-7 py-4 transition-all hover:shadow-[0_10px_30px_-8px_rgba(63,174,98,0.6)]"
              style={{ background: "var(--green)", color: "#ffffff" }}
            >
              Explore products
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full font-semibold text-sm px-7 py-4 transition-colors hover:bg-white hover:text-[#05287c]"
              style={{ color: "#ffffff", border: "1.5px solid rgba(255,255,255,0.4)" }}
            >
              Request a bulk quote
            </Link>
          </div>
        </div>

        {/* ── Right: glass card ── */}
        <div className="lg:col-span-5 lg:justify-self-end w-full max-w-sm hidden md:block">
          <div
            className="rounded-3xl p-6 animate-float"
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", backdropFilter: "blur(14px)" }}
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "#9fd4b0" }}>
                Our range
              </span>
              <span className="text-[11px] font-medium" style={{ color: "rgba(221,229,245,0.7)" }}>
                Export grade
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {PRODUCT_CHIPS.map((p) => (
                <span
                  key={p}
                  className="text-sm font-medium rounded-full px-3.5 py-1.5"
                  style={{ background: "rgba(255,255,255,0.12)", color: "#ffffff" }}
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 pt-5" style={{ borderTop: "1px solid rgba(255,255,255,0.14)" }}>
              <img
                src="/images/gallery/thumbs/kunde-packs.webp"
                alt="Kunde packs"
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div>
                <p className="font-display text-lg leading-tight" style={{ color: "#ffffff" }}>
                  Naturally dried
                </p>
                <p className="text-xs mt-1" style={{ color: "rgba(221,229,245,0.75)" }}>
                  No additives · nutrients locked in
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Slide switcher with progress bars ── */}
      <div className="absolute left-0 right-0 bottom-28 md:bottom-32 z-10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-4 gap-3 md:gap-5">
          {HERO_SLIDES.map((s, i) => (
            <button key={s.src} type="button" onClick={() => setActive(i)} className="text-left group" aria-label={`Show slide: ${s.label}`}>
              <div className="h-[3px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.22)" }}>
                {i === active ? (
                  <div
                    key={`p-${active}`}
                    className="h-full origin-left rounded-full"
                    style={{ background: "var(--green-400)", animation: `progress ${SLIDE_INTERVAL_MS}ms linear forwards` }}
                  />
                ) : (
                  <div className="h-full rounded-full" style={{ background: i < active ? "rgba(255,255,255,0.6)" : "transparent" }} />
                )}
              </div>
              <span
                className="hidden sm:block mt-2.5 text-xs font-medium transition-colors"
                style={{ color: i === active ? "#ffffff" : "rgba(221,229,245,0.55)" }}
              >
                0{i + 1} — {s.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Curved bottom edge, echoing the logo's stem ── */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[90px] md:h-[120px]"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 120V78C380 18 980 6 1440 70v50H0z" fill="#ffffff" />
        <path d="M0 64C400 6 960 -6 1440 56" fill="none" stroke="#3fae62" strokeWidth="2.5" opacity="0.9" />
      </svg>
    </section>
  );
}
