import Link from "next/link";
import { getSiteSettings } from "@/lib/api";
import LeafMark from "@/components/brand/LeafMark";

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Kitale%2C+Kenya";

export default async function CTASection() {
  let settings: any = null;
  try {
    const res = await getSiteSettings();
    settings = res?.data;
  } catch (e) {}

  const email = settings?.contactEmail || "agrodakk@gmail.com";
  const phone = settings?.contactPhone as string | undefined;
  const whatsapp = phone ? `https://wa.me/${phone.replace(/\D/g, "")}` : null;
  const address = (settings?.address || "Kitale, Kenya").replace(/^Address:\s*/i, "");

  const contactItems = [
    { label: "Head office", value: address, href: MAPS_URL, icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" },
    { label: "Email", value: email, href: `mailto:${email}`, icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    ...(phone
      ? [{ label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}`, icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" }]
      : []),
  ];

  return (
    <section className="py-24 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div
          className="relative grid lg:grid-cols-2 rounded-[32px] overflow-hidden"
          style={{ background: "linear-gradient(150deg, var(--navy) 0%, var(--navy-950) 100%)" }}
        >
          <LeafMark
            className="absolute -left-16 -top-10 w-[380px] opacity-[0.06] pointer-events-none"
            leafColor="#ffffff"
            stemColor="#ffffff"
          />

          {/* ── Copy + contacts ── */}
          <div className="relative p-8 md:p-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: "#9fd4b0" }}>
              Let's work together
            </span>
            <h2 className="mt-5 mb-5 leading-[1.06] text-white" style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)" }}>
              Let's grow <span className="italic" style={{ color: "var(--green-400)" }}>together.</span>
            </h2>
            <p className="leading-relaxed mb-10 max-w-md" style={{ color: "rgba(221,229,245,0.75)" }}>
              Whether you're a farmer looking to partner, a retailer stocking up, or an importer sourcing
              African vegetables and chillies, we'd love to hear from you.
            </p>

            <div className="space-y-3 mb-10">
              {contactItems.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl p-3 pr-5 transition-colors hover:bg-white/[0.06]"
                >
                  <span className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(63,174,98,0.16)", color: "#9fd4b0" }}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={c.icon} />
                    </svg>
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: "rgba(221,229,245,0.5)" }}>
                      {c.label}
                    </span>
                    <span className="block text-white truncate">{c.value}</span>
                  </span>
                  <svg className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full font-semibold text-sm px-7 py-4 text-white transition-colors hover:bg-[#0a5524]"
                style={{ background: "var(--green)" }}
              >
                Get a quote
              </Link>
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full font-semibold text-sm px-7 py-4 text-white transition-colors hover:bg-white hover:text-[#05287c]"
                  style={{ border: "1.5px solid rgba(255,255,255,0.35)" }}
                >
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </div>

          {/* ── Photo with location card ── */}
          <div className="relative min-h-[360px] lg:min-h-full">
            <img
              src="/images/gallery/sorting-fresh-leaves.webp "
              alt="Agrodakk Foods facility in Kitale"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 lg:bg-gradient-to-r from-[#031645]/60 via-transparent to-transparent" />
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute left-6 right-6 bottom-6 md:left-auto md:w-80 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xl"
            >
              <span className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "var(--green)" }}>
                <LeafMark className="w-7 h-7" leafColor="#ffffff" stemColor="#ffffff" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg leading-tight" style={{ color: "var(--navy)" }}>
                  Visit us in Kitale
                </span>
                <span className="block text-xs mt-0.5 font-semibold" style={{ color: "var(--green)" }}>
                  Get directions →
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
