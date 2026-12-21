import Link from "next/link";
import LeafMark from "@/components/brand/LeafMark";

interface AboutSnippetProps {
  siteName?: string;
}

const PROMISES = [
  { title: "Sourced from smallholders", text: "We buy directly from farmers in Kitale and Trans Nzoia, paying fair prices." },
  { title: "Hand-sorted, gently dried", text: "Every leaf is checked by hand, then dried to lock in colour and nutrients." },
  { title: "Export-ready packaging", text: "Sealed, labelled and traceable packs built for local shelves and global buyers." },
];

export default function AboutSnippet({ siteName = "Agrodakk Foods" }: AboutSnippetProps) {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        {/* ── Left: photo collage ── */}
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-5 grid-rows-6 gap-4 h-[460px] md:h-[560px]">
            <div className="col-span-3 row-span-6 rounded-[28px] overflow-hidden">
              <img
                src="/images/gallery/staff-trio-banner.webp"
                alt="Agrodakk staff beside the product banner"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 row-span-3 rounded-[28px] overflow-hidden">
              <img
                src="/images/gallery/thumbs/sorting-fresh-leaves.webp"
                alt="Hand-sorting fresh leaves"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-2 row-span-3 rounded-[28px] overflow-hidden">
              <img
                src="/images/gallery/thumbs/leaves-drying.webp"
                alt="Leaves drying"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Rotating badge */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 lg:left-[60%] w-32 h-32 md:w-36 md:h-36 rounded-full bg-white flex items-center justify-center shadow-[0_20px_40px_-15px_rgba(5,40,124,0.35)]">
            <svg viewBox="0 0 120 120" className="absolute inset-2 animate-spin-slow" aria-hidden="true">
              <defs>
                <path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <text fontSize="8.6" fontWeight="700" letterSpacing="2.05" fill="#05287c">
                <textPath href="#badge-circle">CONNECTING FARMERS • TO GLOBAL MARKET • </textPath>
              </text>
            </svg>
            <span className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "var(--green)" }}>
              <LeafMark className="w-8 h-8" leafColor="#ffffff" stemColor="#ffffff" />
            </span>
          </div>
        </div>

        {/* ── Right: copy ── */}
        <div className="order-1 lg:order-2">
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-6"
            style={{ background: "var(--green-50)", color: "var(--green)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--green)" }} />
            About {siteName}
          </span>
          <h2
            className="leading-[1.08] mb-6"
            style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)", color: "var(--navy)" }}
          >
            Rooted in Kitale.{" "}
            <span className="italic" style={{ color: "var(--green)" }}>
              Built for the world.
            </span>
          </h2>
          <p className="text-lg leading-relaxed mb-10" style={{ color: "var(--body)" }}>
            {siteName} is a Kenyan agribusiness turning traditional African vegetables and chillies into
            shelf-stable, nutrient-rich products. We partner with smallholder farmers to promote sustainable
            agriculture and open doors to new markets, one harvest at a time.
          </p>

          <ul className="space-y-5 mb-10">
            {PROMISES.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span
                  className="flex-shrink-0 mt-0.5 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "var(--navy)", color: "#ffffff" }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold" style={{ color: "var(--navy-900)" }}>
                    {p.title}
                  </p>
                  <p className="text-sm leading-relaxed mt-0.5" style={{ color: "var(--body)" }}>
                    {p.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-full font-semibold text-sm px-7 py-4 text-white transition-colors hover:bg-[#071d57]"
              style={{ background: "var(--navy)" }}
            >
              Read our story
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link href="/contact" className="text-sm font-semibold underline underline-offset-4 decoration-2" style={{ color: "var(--green)", textDecorationColor: "var(--green-100)" }}>
              Partner with us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
