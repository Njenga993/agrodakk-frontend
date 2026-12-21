import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts, getSiteSettings } from "@/lib/api";
import { getStrapiURL } from "@/lib/strapi";
import AddToCartSection from "@/components/cart/AddToCartSection";
import ProductGallery from "@/components/products/ProductGallery";
import ProductCard from "@/components/products/ProductCard";
import { Eyebrow } from "@/components/layout/PageHero";

export async function generateStaticParams() {
  const res = await getProducts().catch(() => ({ data: [] }));
  return (res.data || []).map((product: any) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await getProduct(slug).catch(() => ({ data: [] }));
  const product: any = res.data?.[0];
  if (!product) return {};
  return {
    title: `${product.name.trim()} | Agrodakk Foods Ltd`,
    description: product.shortDescription || undefined,
  };
}

const FEATURES = [
  "Naturally dried",
  "No additives",
  "Hand-sorted",
  "Grown in Kenya",
  "Export-grade packing",
  "Sourced from smallholders",
];

const textOf = (block: any) => block.children?.map((c: any) => c.text).join("") || "";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await getProduct(slug).catch(() => ({ data: [] }));
  const product: any = res.data?.[0];
  if (!product) notFound();

  const all = await getProducts().catch(() => ({ data: [] as any[] }));
  const related = (all.data || [])
    .filter((p: any) => p.slug !== product.slug)
    .sort((a: any, b: any) => Number(b.product_category?.slug === product.product_category?.slug) - Number(a.product_category?.slug === product.product_category?.slug))
    .slice(0, 4);

  // Pricing is hidden across all products: quote on request
  const hidePrice = true;
  const name = product.name.trim();
  const isChilli = product.product_category?.slug === "chillies";
  const tint = isChilli ? "var(--navy-50)" : "var(--green-50)";
  const images = (product.images || []).map((img: any) => ({ url: getStrapiURL(img.url), alt: img.alternativeText || name }));
  const quoteHref = `/contact/?topic=Bulk%20order&product=${encodeURIComponent(name)}`;
  const settings: any = (await getSiteSettings().catch(() => null))?.data;
  const phoneDigits = String(settings?.contactPhone || "").replace(/\D/g, "");
  const whatsappHref = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(`Hello Agrodakk, I'd like a quote for ${name}.`)}`
    : "/contact";
  const paragraphs = Array.isArray(product.description)
    ? product.description.map(textOf).filter((t: string) => t.trim())
    : product.description
    ? [String(product.description)]
    : [];

  return (
    <main className="bg-white">
      {/* ── Breadcrumb band ── */}
      <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--line)" }}>
        <nav className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }} aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#05287c]">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#05287c]">Products</Link>
          <span>/</span>
          <span className="truncate font-medium" style={{ color: "var(--navy-900)" }}>{name}</span>
        </nav>
      </div>

      {/* ── Main ── */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12 md:py-20 grid md:grid-cols-2 gap-10 lg:gap-16">
        <ProductGallery images={images} name={name} tint={tint} />

        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {product.product_category && (
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] rounded-full px-3 py-1.5 text-white" style={{ background: isChilli ? "var(--navy)" : "var(--green)" }}>
                {product.product_category.name}
              </span>
            )}
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5"
              style={product.inStock ? { background: "var(--green-50)", color: "var(--green)" } : { background: "#fef2f2", color: "#b91c1c" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: product.inStock ? "var(--green)" : "#b91c1c" }} />
              {product.inStock ? "In stock" : "Out of stock"}
            </span>
          </div>

          <h1 className="leading-[1.05] mb-5" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", color: "var(--navy)", letterSpacing: "-0.03em" }}>
            {name}
          </h1>
          <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--body)" }}>
            {product.shortDescription || "Premium quality dried vegetable, naturally processed and carefully packed to preserve nutrients and flavour."}
          </p>

          {/* Price / quote box */}
          {hidePrice ? (
            <div className="rounded-[22px] p-5 sm:p-6 mb-8 flex items-start gap-4" style={{ background: "var(--navy-50)", border: "1px solid var(--navy-100)" }}>
              <span className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-white" style={{ background: "var(--navy)" }}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                </svg>
              </span>
              <div>
                <p className="font-display text-lg" style={{ color: "var(--navy-900)" }}>Price on request</p>
                <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--body)" }}>
                  Pricing depends on quantity, season and destination. Send us a quick request and we'll reply with a quote.
                </p>
              </div>
            </div>
          ) : null}

          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 mb-10">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--navy-900)" }}>
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "var(--green)", color: "#ffffff" }}>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            {hidePrice ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={quoteHref}
                  className="group flex-1 inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm px-7 py-4 text-white transition-colors hover:bg-[#0a5524]"
                  style={{ background: "var(--green)" }}
                >
                  Request a quote
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm px-7 py-4 transition-colors hover:bg-[#05287c] hover:text-white"
                  style={{ color: "var(--navy)", border: "1.5px solid var(--navy)" }}
                >
                  Ask on WhatsApp
                </a>
              </div>
            ) : (
              <AddToCartSection
                product={{
                  documentId: product.documentId,
                  name: product.name,
                  slug: product.slug,
                  price: product.price ?? 500,
                  image: images[0]?.url,
                  category: product.product_category?.name,
                }}
              />
            )}

            <div className="grid grid-cols-3 gap-3 mt-8 pt-8" style={{ borderTop: "1px dashed var(--line)" }}>
              {[
                ["Pack size", isChilli ? "100g retail · 5–1,000kg bulk" : "50g retail pack"],
                ["Origin", "Kitale, Kenya"],
                ["Supply", "Retail & bulk"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>{k}</p>
                  <p className="text-sm font-medium mt-1" style={{ color: "var(--navy-900)" }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Description ── */}
      {paragraphs.length > 0 && (
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="rounded-[28px] p-8 md:p-12 grid md:grid-cols-12 gap-8" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
              <div className="md:col-span-4">
                <Eyebrow tone="navy">About this product</Eyebrow>
                <h2 className="font-display text-3xl" style={{ color: "var(--navy)" }}>{name}</h2>
              </div>
              <div className="md:col-span-8 space-y-4 text-lg leading-relaxed" style={{ color: "var(--body)" }}>
                {paragraphs.map((t: string, i: number) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Related ── */}
      {related.length > 0 && (
        <section className="py-20" style={{ background: "var(--surface)" }}>
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div>
                <Eyebrow>You may also like</Eyebrow>
                <h2 className="leading-[1.08]" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)", color: "var(--navy)" }}>
                  More from <span className="italic" style={{ color: "var(--green)" }}>our range.</span>
                </h2>
              </div>
              <Link
                href="/products"
                className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold rounded-full px-6 py-3 transition-colors hover:bg-[#05287c] hover:text-white"
                style={{ color: "var(--navy)", border: "1.5px solid var(--navy)" }}
              >
                All products
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {related.map((p: any) => (
                <ProductCard key={p.documentId} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
