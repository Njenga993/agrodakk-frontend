import LeafMark from "@/components/brand/LeafMark";

const MARQUEE = ["Kunde", "Managu", "Saga", "Terere", "Chilli Flakes", "Chilli Powder", "Whole Chillies"];

const facts = [
  {
    number: "01",
    title: "International reach",
    description:
      "Agrodakk Foods has grown beyond Kenya and now serves buyers on several continents with premium dried vegetables and chillies.",
  },
  {
    number: "02",
    title: "Traditional, nutrient-dense greens",
    description:
      "Managu, Saga, Kunde and Terere are rich in iron, calcium and protein. Drying keeps them available all year round.",
  },
  {
    number: "03",
    title: "Kitale roots",
    description:
      "Our headquarters and processing facility sit in Kitale, the heart of Kenya's most productive farming region.",
  },
];

export default function DidYouKnow() {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--navy-950)" }}>
      {/* ── Marquee band ── */}
      <div className="relative py-5 overflow-hidden" style={{ background: "var(--green)" }}>
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
              {[...MARQUEE, ...MARQUEE].map((item, i) => (
                <span key={`${dup}-${i}`} className="flex items-center">
                  <span className="font-display italic text-2xl md:text-3xl px-8 whitespace-nowrap text-white">{item}</span>
                  <LeafMark className="w-7 h-7 opacity-60" leafColor="#ffffff" stemColor="#ffffff" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Facts ── */}
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 md:py-28 grid lg:grid-cols-12 gap-14">
        <LeafMark
          className="absolute -left-20 -bottom-24 w-[420px] opacity-[0.05] pointer-events-none"
          leafColor="#ffffff"
          stemColor="#ffffff"
        />

        <div className="lg:col-span-5 relative">
          <span className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "#9fd4b0" }}>
            Did you know?
          </span>
          <h2 className="mt-5 mb-6 leading-[1.08]" style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)", color: "#ffffff" }}>
            A few things <span className="italic" style={{ color: "var(--green-400)" }}>worth knowing</span> about us.
          </h2>
          <p className="leading-relaxed mb-10 max-w-md" style={{ color: "rgba(221,229,245,0.7)" }}>
            From the fields of Trans Nzoia to export shelves, here's what makes Agrodakk different.
          </p>
          <div className="relative rounded-[26px] overflow-hidden aspect-[4/3] max-w-md">
            <img src="/images/gallery/thumbs/leaves-drying-closeup.webp" alt="Dried leaves" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(3,22,69,0.75), transparent 60%)" }} />
            <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-white">
              Naturally dried, with nothing added.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 relative flex flex-col justify-center">
          {facts.map((f) => (
            <div
              key={f.number}
              className="group grid grid-cols-[4.5rem_1fr] md:grid-cols-[7rem_1fr] gap-5 md:gap-8 py-9 transition-colors"
              style={{ borderTop: "1px solid rgba(221,229,245,0.12)" }}
            >
              <span className="font-display text-outline leading-none transition-all duration-300 group-hover:[-webkit-text-stroke-color:#ffffff]" style={{ fontSize: "clamp(3.2rem, 6vw, 5rem)" }}>
                {f.number}
              </span>
              <div className="pt-2">
                <h3 className="font-display text-2xl mb-3 text-white">{f.title}</h3>
                <p className="leading-relaxed" style={{ color: "rgba(221,229,245,0.7)" }}>
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
