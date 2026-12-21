import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/api";
import PageHero, { Accent, Eyebrow } from "@/components/layout/PageHero";
import LeafMark from "@/components/brand/LeafMark";

export const metadata: Metadata = {
  title: "About Us | Agrodakk Foods Ltd",
  description:
    "Agrodakk Foods is a Kenyan agribusiness in Kitale connecting smallholder farmers to local and international markets with premium dried African vegetables and chillies.",
};

const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "2,000+", label: "Happy customers" },
  { value: "50+", label: "Local partners" },
  { value: "10+", label: "International partners" },
];

const values = [
  {
    title: "Quality first",
    description: "Every product goes through careful quality checks so it meets food safety standards before it reaches our customers.",
    icon: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z",
  },
  {
    title: "Sustainable farming",
    description: "We work hand-in-hand with smallholder farmers to promote responsible practices that protect the land for the next harvest.",
    icon: "M12 3v1m0 16v1m-8-9H3m18 0h-1M5.636 5.636l-.707-.707M19.071 19.071l-.707-.707M5.636 18.364l-.707.707M19.071 4.929l-.707.707M12 8a4 4 0 100 8 4 4 0 000-8z",
  },
  {
    title: "Farmer empowerment",
    description: "Fair prices, training and direct market access help farming communities build lasting livelihoods.",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "Global reach",
    description: "From Kitale to the world, we connect Kenyan farmers to international markets with traceability and transparency.",
    icon: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582",
  },
];

const timeline = [
  { year: "2014", title: "Founded", desc: "Agrodakk Foods established in Kitale, Kenya with a vision to connect farmers to markets." },
  { year: "2016", title: "First export", desc: "Began exporting dried vegetables to regional East African markets." },
  { year: "2019", title: "Farmer network", desc: "Built a network of 50+ smallholder farming partners across Trans Nzoia County." },
  { year: "2022", title: "International growth", desc: "Expanded operations to serve international markets across multiple continents." },
  { year: "2025", title: "Scaling impact", desc: "Over 2,000 customers served with plans for continued expansion." },
];

export default async function AboutPage() {
  let siteName = "Agrodakk Foods Ltd";
  try {
    const settings = await getSiteSettings();
    siteName = settings?.data?.siteName || siteName;
  } catch (e) {}

  return (
    <main className="bg-white">
      <PageHero
        eyebrow="About us"
        title={
          <>
            Connecting farmers to <Accent>global opportunities.</Accent>
          </>
        }
        description={`${siteName} is a Kenyan agribusiness producing and supplying premium dried vegetables and chillies to local and international markets.`}
        image="/uploads/flake_powder_b46ce65d04.png"
        imagePosition="center 55%"
      />

      {/* ── Stats card (overlaps hero) ── */}
      <section className="relative z-10 -mt-16 md:-mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-3xl bg-white overflow-hidden" style={{ boxShadow: "0 30px 60px -25px rgba(5,40,124,0.28)", border: "1px solid var(--line)" }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={["p-6 md:p-8 border-[#e3e8f0]", i < 2 ? "border-b lg:border-b-0" : "", i % 2 === 0 ? "border-r" : "", i === 1 ? "lg:border-r" : ""].join(" ")}
              >
                <p className="font-display tabular-nums leading-none" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.7rem)", color: "var(--navy)" }}>{s.value}</p>
                <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="relative">
            <div className="grid grid-cols-5 gap-4">
              <div className="col-span-3 rounded-[28px] overflow-hidden aspect-[3/4]">
                <img src="/images/gallery/staff-trio-banner.webp" alt="Agrodakk staff beside our product banner" className="w-full h-full object-cover" />
              </div>
              <div className="col-span-2 flex flex-col gap-4 pt-12">
                <div className="rounded-[28px] overflow-hidden aspect-square">
                  <img src="/images/gallery/thumbs/sorting-red-chillies.webp" alt="Sorting red chillies" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-[28px] p-5 text-white flex-1 flex flex-col justify-between" style={{ background: "var(--green)" }}>
                  <LeafMark className="w-9 h-9" leafColor="#ffffff" stemColor="#ffffff" />
                  <p className="font-display text-lg leading-snug mt-4">Since 2014 in Kitale</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="leading-[1.08] mb-7" style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)", color: "var(--navy)" }}>
              Rooted in nature, <span className="italic" style={{ color: "var(--green)" }}>committed to you.</span>
            </h2>
            <div className="space-y-5 text-lg leading-relaxed" style={{ color: "var(--body)" }}>
              <p>
                Based in Kitale, the heart of Kenya's agricultural region, we work closely with smallholder farmers to
                source the finest vegetables and chillies. Our supply chain is built on trust, transparency and shared prosperity.
              </p>
              <p>
                Every product that leaves our facility is carefully sorted, naturally dried and packed to preserve
                nutrients and flavour. We are committed to quality, integrity and innovation at every step.
              </p>
              <p>
                Our vision is clear: connect farmers to the world while delivering products that meet the highest
                standards of safety and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Eyebrow tone="navy">What drives us</Eyebrow>
            <h2 className="leading-[1.08]" style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)", color: "var(--navy)" }}>
              Four values, <span className="italic" style={{ color: "var(--green)" }}>every harvest.</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={v.title} className="group rounded-[26px] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-24px_rgba(5,40,124,0.35)]" style={{ border: "1px solid var(--line)" }}>
                <div className="flex items-center justify-between mb-8">
                  <span className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-[#0e6d2f] group-hover:text-white" style={{ background: "var(--green-50)", color: "var(--green)" }}>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={v.icon} />
                    </svg>
                  </span>
                  <span className="font-display text-outline text-4xl leading-none" style={{ WebkitTextStroke: "1.2px var(--navy-100)" }}>0{i + 1}</span>
                </div>
                <h3 className="font-display text-xl mb-3" style={{ color: "var(--navy-900)" }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--body)" }}>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="relative py-24 md:py-28 overflow-hidden" style={{ background: "var(--navy-950)" }}>
        <LeafMark className="absolute -left-20 -bottom-24 w-[420px] opacity-[0.05] pointer-events-none" leafColor="#ffffff" stemColor="#ffffff" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "#9fd4b0" }}>Our journey</span>
          <h2 className="mt-5 mb-16 leading-[1.08] text-white max-w-2xl" style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)" }}>
            From Kitale <span className="italic" style={{ color: "var(--green-400)" }}>to global markets.</span>
          </h2>

          <ol className="relative grid md:grid-cols-5 gap-10 md:gap-6">
            <span className="hidden md:block absolute left-0 right-0 top-[22px] h-px" style={{ background: "rgba(221,229,245,0.18)" }} aria-hidden="true" />
            <span className="md:hidden absolute left-[22px] top-0 bottom-0 w-px" style={{ background: "rgba(221,229,245,0.18)" }} aria-hidden="true" />
            {timeline.map((t, i) => {
              const last = i === timeline.length - 1;
              return (
                <li key={t.year} className="relative pl-16 md:pl-0">
                  <span
                    className="absolute md:relative left-0 top-0 w-11 h-11 rounded-full flex items-center justify-center mb-6"
                    style={{ background: last ? "var(--green)" : "var(--navy-950)", border: `2px solid ${last ? "var(--green)" : "rgba(63,174,98,0.6)"}` }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ background: last ? "#ffffff" : "#3fae62" }} />
                  </span>
                  <p className="font-display text-3xl mb-2" style={{ color: last ? "#3fae62" : "#ffffff" }}>{t.year}</p>
                  <p className="font-semibold mb-2 text-white">{t.title}</p>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(221,229,245,0.65)" }}>{t.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── Team band ── */}
      <section className="pt-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative rounded-[32px] overflow-hidden group" style={{ minHeight: "480px" }}>
            <img src="/images/gallery/team-banner-yard.webp" alt="The Agrodakk Foods team" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.03]" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(3,22,69,0.88) 0%, rgba(3,22,69,0.1) 60%)" }} />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "#9fd4b0" }}>The people behind every pack</span>
                <h2 className="mt-3 text-white max-w-xl leading-tight" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)" }}>
                  One team, <span className="italic" style={{ color: "var(--green-400)" }}>from farm to pack.</span>
                </h2>
              </div>
              <Link href="/gallery" className="self-start md:self-auto inline-flex items-center gap-2 rounded-full font-semibold text-sm px-7 py-4 bg-white transition-colors hover:bg-[#eef7f1]" style={{ color: "var(--navy)" }}>
                View the gallery
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-24 md:py-28">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <span className="mx-auto mb-8 w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "var(--green-50)" }}>
            <LeafMark className="w-9 h-9" leafColor="#0e6d2f" stemColor="#05287c" />
          </span>
          <span className="block text-xs font-semibold uppercase tracking-[0.16em] mb-6" style={{ color: "var(--green)" }}>Our mission</span>
          <blockquote className="font-display italic leading-snug" style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.4rem)", color: "var(--navy)" }}>
            “To empower smallholder farmers through sustainable agriculture, value addition and direct access to global
            markets, while delivering premium quality dried vegetables and chillies to customers worldwide.”
          </blockquote>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative rounded-[32px] overflow-hidden px-8 py-14 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-white" style={{ background: "linear-gradient(150deg, var(--navy) 0%, var(--navy-950) 100%)" }}>
            <LeafMark className="absolute -right-10 -bottom-16 w-[340px] opacity-[0.07] pointer-events-none" leafColor="#ffffff" stemColor="#ffffff" />
            <div className="relative max-w-xl">
              <h2 className="leading-tight mb-3" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)" }}>
                Let's work <span className="italic" style={{ color: "var(--green-400)" }}>together.</span>
              </h2>
              <p style={{ color: "rgba(221,229,245,0.78)" }}>
                Whether you're a farmer looking to partner with us or a buyer seeking premium dried vegetables and chillies, we'd love to hear from you.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center rounded-full font-semibold text-sm px-7 py-4 transition-colors hover:bg-[#0a5524]" style={{ background: "var(--green)" }}>
                Get in touch
              </Link>
              <Link href="/products" className="inline-flex items-center rounded-full font-semibold text-sm px-7 py-4 transition-colors hover:bg-white hover:text-[#05287c]" style={{ border: "1.5px solid rgba(255,255,255,0.35)" }}>
                Browse products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
