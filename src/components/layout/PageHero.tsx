import type { ReactNode } from "react";
import LeafMark from "@/components/brand/LeafMark";

// Shared navy hero used across inner pages (matches the Contact page).
export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imagePosition = "center center",
  children,
  curveColor = "#ffffff",
  compact = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string;
  imagePosition?: string;
  children?: ReactNode;
  curveColor?: string;
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--navy-950)" }}>
      {image && (
        <img src={image} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: imagePosition }} />
      )}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(100deg, rgba(3,22,69,0.96) 0%, rgba(5,40,124,0.86) 45%, rgba(5,40,124,0.45) 100%)" }}
      />
      <LeafMark className="absolute -right-20 top-10 w-[520px] opacity-[0.06] pointer-events-none hidden lg:block" leafColor="#ffffff" stemColor="#ffffff" />

      <div className={`relative max-w-7xl mx-auto px-5 lg:px-8 pt-20 md:pt-28 ${compact ? "pb-32 md:pb-40" : "pb-40 md:pb-48"}`}>
        <span
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-7"
          style={{ background: "rgba(255,255,255,0.08)", color: "#9fd4b0", border: "1px solid rgba(255,255,255,0.14)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3fae62" }} />
          {eyebrow}
        </span>
        <h1 className="leading-[1.03] mb-6 max-w-3xl text-white" style={{ fontSize: "clamp(2.5rem, 5.8vw, 4.8rem)", letterSpacing: "-0.035em" }}>
          {title}
        </h1>
        {description && (
          <p className="text-lg leading-relaxed max-w-xl" style={{ color: "rgba(221,229,245,0.82)" }}>
            {description}
          </p>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-[80px] md:h-[110px]" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120V78C380 18 980 6 1440 70v50H0z" fill={curveColor} />
        <path d="M0 64C400 6 960 -6 1440 56" fill="none" stroke="#3fae62" strokeWidth="2.5" opacity="0.9" />
      </svg>
    </section>
  );
}

// Italic green accent used inside hero titles
export function Accent({ children }: { children: ReactNode }) {
  return (
    <span className="italic" style={{ color: "var(--green-400)" }}>
      {children}
    </span>
  );
}

// Small pill label used above section headings
export function Eyebrow({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "navy" }) {
  const green = tone === "green";
  return (
    <span
      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full px-3.5 py-1.5 mb-6"
      style={{
        background: green ? "var(--green-50)" : "var(--navy-50)",
        color: green ? "var(--green)" : "var(--navy)",
        border: green ? "none" : "1px solid var(--navy-100)",
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: green ? "var(--green)" : "var(--navy)" }} />
      {children}
    </span>
  );
}
