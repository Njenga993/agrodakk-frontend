import Link from "next/link";
import LeafMark from "@/components/brand/LeafMark";

export default function NotFound() {
  return (
    <main className="relative overflow-hidden" style={{ background: "var(--navy-950)" }}>
      <LeafMark className="absolute -right-24 -bottom-24 w-[560px] opacity-[0.06] pointer-events-none" leafColor="#ffffff" stemColor="#ffffff" />
      <div className="relative max-w-3xl mx-auto px-5 py-28 md:py-40 text-center">
        <span className="mx-auto mb-8 w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "var(--green)" }}>
          <LeafMark className="w-9 h-9" leafColor="#ffffff" stemColor="#ffffff" />
        </span>
        <p className="font-display text-outline leading-none mb-6" style={{ fontSize: "clamp(5rem, 14vw, 9rem)" }}>404</p>
        <h1 className="text-white leading-tight mb-4" style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)" }}>
          This page has <span className="italic" style={{ color: "var(--green-400)" }}>gone to seed.</span>
        </h1>
        <p className="text-lg mb-10" style={{ color: "rgba(221,229,245,0.75)" }}>
          The page you're looking for doesn't exist or has moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full font-semibold text-sm px-7 py-4 text-white transition-colors hover:bg-[#0a5524]" style={{ background: "var(--green)" }}>
            Back to home
          </Link>
          <Link href="/products" className="rounded-full font-semibold text-sm px-7 py-4 text-white transition-colors hover:bg-white hover:text-[#05287c]" style={{ border: "1.5px solid rgba(255,255,255,0.35)" }}>
            Browse products
          </Link>
        </div>
      </div>
    </main>
  );
}
