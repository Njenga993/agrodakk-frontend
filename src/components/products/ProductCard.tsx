import Link from "next/link";
import { getStrapiURL } from "@/lib/strapi";

// Photos (pack shots) fill the card; cut-out product renders (chilli jars) sit centred on a tint.
const isPhoto = (url: string) => url.startsWith("/images/");

export default function ProductCard({ product, index }: { product: any; index?: number }) {
  const img = product.images?.[0];
  const url = img ? getStrapiURL(img.url) : "";
  const photo = url && isPhoto(url);
  const isChilli = product.product_category?.slug === "chillies";
  const tint = isChilli ? "var(--navy-50)" : "var(--green-50)";
  const accent = isChilli ? "var(--navy)" : "var(--green)";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col rounded-[22px] sm:rounded-[26px] bg-white p-2 sm:p-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-24px_rgba(5,40,124,0.35)]"
      style={{ border: "1px solid var(--line)" }}
    >
      <div className="relative aspect-square rounded-[18px] sm:rounded-[20px] overflow-hidden" style={{ background: tint }}>
        {url && (
          <img
            src={url}
            alt={img.alternativeText || product.name}
            loading="lazy"
            className={
              "w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.06] " +
              (photo ? "object-cover" : "object-contain p-4 mix-blend-multiply")
            }
          />
        )}
        <span
          className="absolute top-2 left-2 sm:top-3 sm:left-3 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 text-white"
          style={{ background: accent }}
        >
          {product.product_category?.name || "Product"}
        </span>
        {typeof index === "number" && (
          <span
            className="hidden sm:flex absolute top-3 right-3 font-display text-xs tabular-nums rounded-full w-8 h-8 items-center justify-center bg-white/90"
            style={{ color: "var(--navy)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 px-2 sm:px-3 pt-4 sm:pt-5 pb-2 sm:pb-3">
        <h3 className="font-display text-base sm:text-xl leading-snug mb-2" style={{ color: "var(--navy-900)" }}>
          {product.name.trim()}
        </h3>
        <p className="hidden sm:block text-sm leading-relaxed line-clamp-2 flex-1" style={{ color: "var(--body)" }}>
          {product.shortDescription || "Premium quality dried vegetable, naturally processed and packed."}
        </p>
        <div className="flex items-center justify-between mt-auto sm:mt-5 pt-3 sm:pt-4" style={{ borderTop: "1px dashed var(--line)" }}>
          <div className="flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <span>{isChilli ? "100g" : "50g"}</span>
            <span className="w-1 h-1 rounded-full" style={{ background: "var(--line)" }} />
            <span>{product.inStock ? "In stock" : "Out of stock"}</span>
          </div>
          <span
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-[-45deg]"
            style={{ background: accent, color: "#ffffff" }}
            aria-hidden="true"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function BulkTile() {
  return (
    <div
      className="relative flex flex-col justify-between rounded-[22px] sm:rounded-[26px] p-5 sm:p-7 overflow-hidden text-white"
      style={{ background: "linear-gradient(160deg, var(--navy) 0%, var(--navy-950) 100%)" }}
    >
      <div className="absolute -right-16 -bottom-16 w-56 h-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(63,174,98,0.35), transparent 70%)" }} />
      <div className="relative">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "#9fd4b0" }}>
          Wholesale & export
        </span>
        <p className="font-display text-lg sm:text-2xl leading-snug mt-3 sm:mt-4">Buying in bulk? We supply retailers, hotels and importers.</p>
      </div>
      <Link
        href="/contact/?topic=Bulk%20order"
        className="relative mt-6 sm:mt-8 inline-flex items-center justify-center gap-2 rounded-full font-semibold text-xs sm:text-sm px-4 sm:px-6 py-3 sm:py-3.5 transition-colors hover:bg-[#0a5524]"
        style={{ background: "var(--green)" }}
      >
        Request a quote
      </Link>
    </div>
  );
}
