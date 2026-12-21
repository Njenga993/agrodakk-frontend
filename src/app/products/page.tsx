import type { Metadata } from "next";
import Link from "next/link";
import { getProducts, getCategories } from "@/lib/api";
import ProductsGrid from "@/components/products/ProductsGrid";
import PageHero, { Accent } from "@/components/layout/PageHero";
import LeafMark from "@/components/brand/LeafMark";

export const metadata: Metadata = {
  title: "Products | Agrodakk Foods Ltd",
  description:
    "Dried Kunde, Managu, Saga, Terere and chilli products from Kitale, Kenya. Naturally dried, in retail packs and bulk supply for wholesalers and exporters.",
};

const PROMISES = [
  { title: "Naturally dried", text: "Gently dried to keep colour, flavour and nutrients.", icon: "M12 3v1m0 16v1m-8-9H3m18 0h-1M5.636 5.636l-.707-.707M19.071 19.071l-.707-.707M5.636 18.364l-.707.707M19.071 4.929l-.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" },
  { title: "Hand-sorted", text: "Every batch is checked by hand before packing.", icon: "M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" },
  { title: "Sealed & traceable", text: "Branded, labelled packs ready for any shelf.", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { title: "Bulk & export", text: "Supply for retailers, hotels and importers.", icon: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" },
];

export default async function ProductsPage() {
  const [productsRes, categoriesRes] = await Promise.all([
    getProducts().catch(() => ({ data: [] })),
    getCategories().catch(() => ({ data: [] })),
  ]);
  const products = productsRes.data || [];
  const categories = categoriesRes.data || [];

  return (
    <main style={{ background: "var(--surface)" }}>
      <PageHero
        eyebrow="Our products"
        title={
          <>
            Traditional greens, <Accent>naturally dried.</Accent>
          </>
        }
        description="Kunde, Managu, Saga, Terere and chilli products, sourced from smallholder farmers in Kitale and packed to keep their goodness."
        image="/images/gallery/mixed-vegetable-packs.webp"
        imagePosition="center 40%"
        curveColor="#f6f8fc"
      />

      <ProductsGrid products={products} categories={categories} />

      {/* ── Promise strip ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {PROMISES.map((p) => (
            <div key={p.title} className="rounded-[22px] bg-white p-5 sm:p-7" style={{ border: "1px solid var(--line)" }}>
              <span className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5" style={{ background: "var(--green-50)", color: "var(--green)" }}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={p.icon} />
                </svg>
              </span>
              <p className="font-display text-lg sm:text-xl mb-1.5" style={{ color: "var(--navy-900)" }}>{p.title}</p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--body)" }}>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bulk CTA ── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div
            className="relative rounded-[32px] overflow-hidden px-8 py-14 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-white"
            style={{ background: "linear-gradient(150deg, var(--navy) 0%, var(--navy-950) 100%)" }}
          >
            <LeafMark className="absolute -right-10 -bottom-16 w-[340px] opacity-[0.07] pointer-events-none" leafColor="#ffffff" stemColor="#ffffff" />
            <div className="relative max-w-xl">
              <h2 className="leading-tight mb-3" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)" }}>
                Need larger quantities? <span className="italic" style={{ color: "var(--green-400)" }}>Let's talk.</span>
              </h2>
              <p style={{ color: "rgba(221,229,245,0.78)" }}>
                Tell us what you need and where it's going, and we'll put together a quote for retail, wholesale or export.
              </p>
            </div>
            <Link
              href="/contact/?topic=Bulk%20order"
              className="relative flex-shrink-0 inline-flex items-center gap-2 rounded-full font-semibold text-sm px-8 py-4 transition-colors hover:bg-[#0a5524]"
              style={{ background: "var(--green)" }}
            >
              Request a bulk quote
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
