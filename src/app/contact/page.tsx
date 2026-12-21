import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/api";
import ContactForm from "@/components/contact/ContactForm";
import OpeningHours from "@/components/contact/OpeningHours";
import LeafMark from "@/components/brand/LeafMark";

export const metadata: Metadata = {
  title: "Contact Us | Agrodakk Foods Ltd",
  description:
    "Get in touch with Agrodakk Foods in Kitale, Kenya for bulk orders, partnerships, farmer registration or general enquiries about our dried African vegetables and chilli products.",
};

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Kitale%2C+Kenya";
const MAP_EMBED = "https://www.google.com/maps?q=Kitale,+Kenya&z=13&output=embed";

const FAQS = [
  {
    q: "Do you supply in bulk?",
    a: "Yes. We supply retailers, wholesalers, hotels and importers. Choose \"Bulk order\" in the form and tell us which products, roughly how much, and where you need them delivered, and we'll come back with a quote.",
  },
  {
    q: "Do you ship outside Kenya?",
    a: "Yes, we serve both local and international markets. Share your destination country and we'll advise on packaging, documentation and shipping options.",
  },
  {
    q: "I'm a farmer. How can I work with Agrodakk?",
    a: "We partner with smallholder farmers around Kitale and Trans Nzoia. Pick \"I'm a farmer\" in the form, tell us where your farm is and what you grow, and our team will reach out.",
  },
  {
    q: "How quickly will you reply?",
    a: "We aim to reply within 24 hours on working days. For anything urgent, call or WhatsApp us during opening hours.",
  },
];

export default async function ContactPage() {
  let settings: any = null;
  try {
    const res = await getSiteSettings();
    settings = res?.data;
  } catch (e) {}

  const email: string = settings?.contactEmail || "agrodakk@gmail.com";
  const phone: string | null = settings?.contactPhone || null;
  const telHref = phone ? `tel:${phone.replace(/\s/g, "")}` : null;
  const whatsapp = phone ? `https://wa.me/${phone.replace(/\D/g, "")}` : null;
  const address: string = (settings?.address || "Kitale, Kenya").replace(/^Address:\s*/i, "").replace(/,(\S)/g, ", $1");

  const quick = [
    telHref && { label: "Call us", value: phone, href: telHref, icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
    whatsapp && { label: "WhatsApp", value: "Chat with us", href: whatsapp, external: true, icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
    { label: "Email", value: email, href: `mailto:${email}`, icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  ].filter(Boolean) as { label: string; value: string; href: string; external?: boolean; icon: string }[];

  return (
    <main className="bg-white">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ background: "var(--navy-950)" }}>
        <img
          src="/uploads/flake_powder_b46ce65d04.png"
          alt="The Agrodakk team at our Kitale facility"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 55%" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(100deg, rgba(3,22,69,0.96) 0%, rgba(5,40,124,0.86) 45%, rgba(5,40,124,0.45) 100%)" }}
        />
        <LeafMark className="absolute -right-20 top-10 w-[520px] opacity-[0.06] pointer-events-none hidden lg:block" leafColor="#ffffff" stemColor="#ffffff" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-24 md:pt-28 pb-44 md:pb-52">
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-7"
            style={{ background: "rgba(255,255,255,0.08)", color: "#9fd4b0", border: "1px solid rgba(255,255,255,0.14)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3fae62" }} />
            Contact us
          </span>
          <h1 className="leading-[1.03] mb-6 max-w-3xl text-white" style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)", letterSpacing: "-0.035em" }}>
            Let's start a <span className="italic" style={{ color: "var(--green-400)" }}>conversation.</span>
          </h1>
          <p className="text-lg leading-relaxed max-w-xl mb-10" style={{ color: "rgba(221,229,245,0.82)" }}>
            Bulk orders, partnerships, farmer registration or a simple question: reach out and a real
            person from our Kitale team will get back to you.
          </p>

          <div className="grid sm:grid-cols-3 gap-3 max-w-3xl">
            {quick.map((q) => (
              <a
                key={q.label}
                href={q.href}
                target={q.external ? "_blank" : undefined}
                rel={q.external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-3.5 rounded-2xl p-4 transition-colors hover:bg-white/[0.14]"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", backdropFilter: "blur(10px)" }}
              >
                <span className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "var(--green)", color: "#ffffff" }}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={q.icon} />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: "rgba(221,229,245,0.6)" }}>
                    {q.label}
                  </span>
                  <span className="block text-sm font-medium text-white truncate">{q.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <svg className="absolute bottom-0 left-0 w-full h-[90px] md:h-[120px]" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120V78C380 18 980 6 1440 70v50H0z" fill="#ffffff" />
          <path d="M0 64C400 6 960 -6 1440 56" fill="none" stroke="#3fae62" strokeWidth="2.5" opacity="0.9" />
        </svg>
      </section>

      {/* ── Form + details ── */}
      <section className="relative z-10 -mt-24 md:-mt-28 pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-6">
          {/* Form card */}
          <div
            className="lg:col-span-7 rounded-[28px] bg-white p-6 sm:p-10"
            style={{ border: "1px solid var(--line)", boxShadow: "0 40px 80px -40px rgba(5,40,124,0.35)" }}
          >
            <h2 className="leading-tight mb-2" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "var(--navy)" }}>
              Send us a message
            </h2>
            <p className="mb-8" style={{ color: "var(--body)" }}>
              Fill in the form and we'll reply by email, usually within one working day.
            </p>
            <ContactForm email={email} whatsapp={whatsapp} />
          </div>

          {/* Details column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div
              className="relative rounded-[28px] p-7 sm:p-9 overflow-hidden text-white"
              style={{ background: "linear-gradient(155deg, var(--navy) 0%, var(--navy-950) 100%)" }}
            >
              <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(63,174,98,0.3), transparent 70%)" }} />
              <div className="relative">
                <h3 className="font-display text-2xl mb-6">Agrodakk Foods Ltd</h3>
                <ul className="space-y-5 mb-8">
                  <li className="flex gap-4">
                    <span className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(63,174,98,0.16)", color: "#9fd4b0" }}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </span>
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-0.5" style={{ color: "rgba(221,229,245,0.55)" }}>Head office</span>
                      <span className="block">{address}</span>
                      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold" style={{ color: "#3fae62" }}>
                        Get directions →
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(63,174,98,0.16)", color: "#9fd4b0" }}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                      </svg>
                    </span>
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-0.5" style={{ color: "rgba(221,229,245,0.55)" }}>Markets</span>
                      <span className="block">Local (Kenya) & international export</span>
                    </span>
                  </li>
                </ul>
                <div className="pt-7" style={{ borderTop: "1px solid rgba(221,229,245,0.14)" }}>
                  <OpeningHours dark />
                </div>
              </div>
            </div>

            <div className="relative rounded-[28px] overflow-hidden flex-1 min-h-[220px]">
              <img src="/images/gallery/thumbs/sorting-fresh-leaves.webp" alt="Staff hand-sorting fresh leaves" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(3,22,69,0.85), transparent 60%)" }} />
              <div className="absolute left-6 right-6 bottom-6 text-white">
                <p className="font-display text-xl leading-snug">Visiting Kitale? Come and see how we work.</p>
                <p className="text-sm mt-1" style={{ color: "rgba(221,229,245,0.8)" }}>Call ahead and we'll arrange a visit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative rounded-[28px] overflow-hidden" style={{ border: "1px solid var(--line)", background: "var(--navy-50)" }}>
            <iframe
              src={MAP_EMBED}
              title="Map showing Kitale, Kenya"
              className="w-full h-[380px] md:h-[440px] block"
              style={{ border: 0, filter: "saturate(0.85)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-4 top-4 md:left-6 md:top-6 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl"
            >
              <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "var(--green)" }}>
                <LeafMark className="w-6 h-6" leafColor="#ffffff" stemColor="#ffffff" />
              </span>
              <span>
                <span className="block font-display text-lg leading-tight" style={{ color: "var(--navy)" }}>Kitale, Kenya</span>
                <span className="block text-xs font-semibold" style={{ color: "var(--green)" }}>Open in Google Maps →</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24" style={{ background: "var(--surface)" }}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-6"
              style={{ background: "var(--navy-50)", color: "var(--navy)", border: "1px solid var(--navy-100)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--navy)" }} />
              FAQs
            </span>
            <h2 className="leading-[1.08] mb-5" style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)", color: "var(--navy)" }}>
              Good <span className="italic" style={{ color: "var(--green)" }}>to know.</span>
            </h2>
            <p className="leading-relaxed" style={{ color: "var(--body)" }}>
              Quick answers to the questions we hear most. Can't find yours? Just send us a message.
            </p>
          </div>
          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-2xl bg-white px-6 py-5 transition-shadow open:shadow-[0_20px_40px_-28px_rgba(5,40,124,0.45)]"
                style={{ border: "1px solid var(--line)" }}
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-lg md:text-xl" style={{ color: "var(--navy-900)" }}>{f.q}</span>
                  <span
                    className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 group-open:rotate-45"
                    style={{ background: "var(--green-50)", color: "var(--green)" }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed pr-12" style={{ color: "var(--body)" }}>
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
