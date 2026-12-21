import Link from "next/link";
import { GALLERY_IMAGES, galleryThumb } from "@/lib/gallery";

const TILES = [
  { file: "sorting-fresh-leaves", caption: "Hand-sorting fresh leaves", span: "col-span-2 row-span-2" },
  { file: "terere-packs", caption: "Terere packs", span: "" },
  { file: "sorting-red-chillies", caption: "Sorting red chillies", span: "" },
  { file: "team-banner-yard", caption: "The Agrodakk team", span: "col-span-2" },
  { file: "leaves-drying", caption: "Drying the harvest", span: "col-span-2" },
];

export default function GalleryTeaser() {
  return (
    <section className="py-24 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-6"
            style={{ background: "var(--green-50)", color: "var(--green)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--green)" }} />
            Life at Agrodakk
          </span>
          <h2 className="leading-[1.08]" style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)", color: "var(--navy)" }}>
            From fresh leaf <span className="italic" style={{ color: "var(--green)" }}>to finished pack.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[170px] md:auto-rows-[210px]">
          {TILES.map((t) => (
            <Link key={t.file} href="/gallery" className={`group relative overflow-hidden rounded-[24px] ${t.span}`} style={{ background: "var(--navy-50)" }}>
              <img
                src={galleryThumb(t.file)}
                alt={t.caption}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              />
              <div
                className="absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(to top, rgba(3,22,69,0.75) 0%, transparent 50%)" }}
              />
              <span className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white translate-y-1 group-hover:translate-y-0 transition-transform">
                {t.caption}
              </span>
            </Link>
          ))}

          <Link
            href="/gallery"
            className="group relative overflow-hidden rounded-[24px] p-6 flex flex-col justify-between text-white col-span-2"
            style={{ background: "var(--navy)" }}
          >
            <span className="font-display leading-none" style={{ fontSize: "clamp(2.6rem, 4vw, 3.4rem)" }}>
              {GALLERY_IMAGES.length}
            </span>
            <span className="flex items-end justify-between gap-3">
              <span className="text-sm leading-snug" style={{ color: "#dde5f5" }}>
                photos from our facility, team and products
              </span>
              <span className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-transform group-hover:rotate-[-45deg]" style={{ background: "var(--green)" }}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
