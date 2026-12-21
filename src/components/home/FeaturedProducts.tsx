import Link from "next/link";
import { getFeaturedProducts } from "@/lib/api";
import ProductCard, { BulkTile } from "@/components/products/ProductCard";

export default async function FeaturedProducts() {
  let products: any[] = [];
  try {
    const res = await getFeaturedProducts();
    products = res.data || [];
  } catch (e) {
    console.log("Products loading...");
  }

  if (products.length === 0) return null;

  return (
    <section className="py-24 md:py-28" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-6"
              style={{ background: "var(--navy-50)", color: "var(--navy)", border: "1px solid var(--navy-100)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--navy)" }} />
              Our products
            </span>
            <h2 className="leading-[1.08]" style={{ fontSize: "clamp(2.1rem, 4vw, 3.3rem)", color: "var(--navy)" }}>
              Traditional greens,{" "}
              <span className="italic" style={{ color: "var(--green)" }}>
                ready when you are.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end flex flex-col lg:items-end gap-5">
            <p className="text-base leading-relaxed lg:text-right max-w-md" style={{ color: "var(--body)" }}>
              Naturally dried vegetables and chilli products in retail packs, with bulk supply
              available for wholesalers and exporters.
            </p>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold rounded-full px-6 py-3 transition-colors hover:bg-[#05287c] hover:text-white"
              style={{ color: "var(--navy)", border: "1.5px solid var(--navy)" }}
            >
              View all products
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {products.map((product: any, i: number) => (
            <ProductCard key={product.documentId} product={product} index={i} />
          ))}
          <BulkTile />
        </div>
      </div>
    </section>
  );
}
