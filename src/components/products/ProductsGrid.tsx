"use client";

import { useMemo, useState } from "react";
import ProductCard, { BulkTile } from "@/components/products/ProductCard";

interface Category {
  documentId: string;
  slug: string;
  name: string;
}

type Sort = "featured" | "az" | "za";

export default function ProductsGrid({ products, categories }: { products: any[]; categories: Category[] }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  // Only show categories that actually have products
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    products.forEach((p) => {
      const s = p.product_category?.slug;
      if (s) c[s] = (c[s] || 0) + 1;
    });
    return c;
  }, [products]);
  const usedCategories = categories.filter((c) => counts[c.slug]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (activeSlug && p.product_category?.slug !== activeSlug) return false;
      if (!q) return true;
      return [p.name, p.shortDescription, p.product_category?.name].join(" ").toLowerCase().includes(q);
    });
    if (sort === "az") list = [...list].sort((a, b) => a.name.trim().localeCompare(b.name.trim()));
    if (sort === "za") list = [...list].sort((a, b) => b.name.trim().localeCompare(a.name.trim()));
    return list;
  }, [products, activeSlug, query, sort]);

  const pill = (active: boolean) => ({
    background: active ? "var(--navy)" : "#ffffff",
    color: active ? "#ffffff" : "var(--navy-900)",
    border: `1.5px solid ${active ? "var(--navy)" : "var(--line)"}`,
  });

  return (
    <section className="relative z-10 -mt-16 md:-mt-20 pb-24">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* ── Toolbar ── */}
        <div
          className="rounded-[24px] bg-white p-3 sm:p-4 mb-10 flex flex-col lg:flex-row lg:items-center gap-3"
          style={{ border: "1px solid var(--line)", boxShadow: "0 30px 60px -30px rgba(5,40,124,0.3)" }}
        >
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <button type="button" onClick={() => setActiveSlug(null)} className="flex-shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors" style={pill(activeSlug === null)}>
              All
              <span className="text-[11px] rounded-full px-1.5 py-0.5 tabular-nums" style={{ background: activeSlug === null ? "rgba(255,255,255,0.18)" : "var(--surface)" }}>
                {products.length}
              </span>
            </button>
            {usedCategories.map((cat) => (
              <button
                key={cat.documentId}
                type="button"
                onClick={() => setActiveSlug(cat.slug)}
                className="flex-shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors"
                style={pill(activeSlug === cat.slug)}
              >
                {cat.name}
                <span className="text-[11px] rounded-full px-1.5 py-0.5 tabular-nums" style={{ background: activeSlug === cat.slug ? "rgba(255,255,255,0.18)" : "var(--surface)" }}>
                  {counts[cat.slug]}
                </span>
              </button>
            ))}
          </div>

          <div className="flex gap-2 lg:ml-auto">
            <label className="relative flex-1 lg:w-64">
              <span className="sr-only">Search products</span>
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color: "var(--muted)" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                className="w-full rounded-full pl-10 pr-4 py-2.5 text-sm outline-none transition focus:ring-4 focus:ring-[#0e6d2f]/10"
                style={{ background: "var(--surface)", border: "1px solid var(--line)", color: "var(--navy-900)" }}
              />
            </label>
            <label>
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-full rounded-full px-4 py-2.5 text-sm outline-none cursor-pointer"
                style={{ background: "var(--surface)", border: "1px solid var(--line)", color: "var(--navy-900)" }}
              >
                <option value="featured">Featured</option>
                <option value="az">Name A–Z</option>
                <option value="za">Name Z–A</option>
              </select>
            </label>
          </div>
        </div>

        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          Showing <span className="font-semibold" style={{ color: "var(--navy-900)" }}>{visible.length}</span>{" "}
          {visible.length === 1 ? "product" : "products"}
          {query && <> for “{query}”</>}
        </p>

        {visible.length === 0 ? (
          <div className="text-center rounded-[26px] bg-white py-20 px-6" style={{ border: "1px solid var(--line)" }}>
            <p className="font-display text-2xl mb-2" style={{ color: "var(--navy)" }}>
              No products found
            </p>
            <p className="mb-6" style={{ color: "var(--body)" }}>
              Try another search or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveSlug(null);
              }}
              className="rounded-full px-6 py-3 text-sm font-semibold text-white"
              style={{ background: "var(--green)" }}
            >
              Show all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {visible.map((p, i) => (
              <ProductCard key={p.documentId} product={p} index={i} />
            ))}
            {!query && !activeSlug && <BulkTile />}
          </div>
        )}
      </div>
    </section>
  );
}
