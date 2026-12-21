"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GALLERY_CATEGORIES,
  GALLERY_IMAGES,
  galleryFull,
  galleryThumb,
  type GalleryCategory,
} from "@/lib/gallery";

type Filter = GalleryCategory | "all";

export default function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(
    () => (filter === "all" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: GALLERY_IMAGES.length };
    GALLERY_IMAGES.forEach((img) => (c[img.category] = (c[img.category] || 0) + 1));
    return c;
  }, []);

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % visible.length)),
    [visible.length]
  );
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length)),
    [visible.length]
  );

  // Keyboard controls + scroll lock while the lightbox is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, next, prev]);

  // Keep the active thumbnail in view
  useEffect(() => {
    if (openIndex === null || !thumbStripRef.current) return;
    const el = thumbStripRef.current.querySelector<HTMLElement>(`[data-thumb="${openIndex}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [openIndex]);

  const current = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      {/* ── Filters ── */}
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter gallery">
        {GALLERY_CATEGORIES.map((cat) => {
          const active = filter === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat.id)}
              className="inline-flex items-center gap-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                padding: "9px 18px",
                background: active ? "#071D57" : "#ffffff",
                color: active ? "#F6F8FC" : "#3A4560",
                border: `1px solid ${active ? "#071D57" : "#E3E8F0"}`,
              }}
            >
              {cat.label}
              <span
                className="text-[11px] rounded-full px-2 py-0.5 tabular-nums"
                style={{
                  background: active ? "rgba(63,174,98,0.25)" : "#EEF2F9",
                  color: active ? "#CFE8D7" : "#7A849B",
                }}
              >
                {counts[cat.id] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Masonry grid ── */}
      <div key={filter} className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
        {visible.map((img, i) => (
          <button
            key={img.file}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="gallery-item group relative block w-full mb-5 overflow-hidden rounded-xl break-inside-avoid text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#3FAE62]/50"
            style={{ background: "#E3E8F0", animationDelay: `${Math.min(i, 12) * 45}ms` }}
            aria-label={`Open photo: ${img.caption}`}
          >
            <img
              src={galleryThumb(img.file)}
              alt={img.alt}
              loading={i < 6 ? "eager" : "lazy"}
              className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{
                aspectRatio:
                  img.orientation === "portrait" ? "2 / 3" : img.orientation === "square" ? "1 / 1" : "3 / 2",
                objectFit: "cover",
              }}
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(to top, rgba(3,22,69,0.8) 0%, transparent 55%)" }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300">
              <div>
                <span
                  className="block text-[10px] font-semibold uppercase tracking-widest mb-1"
                  style={{ color: "#9FD4B0" }}
                >
                  {GALLERY_CATEGORIES.find((c) => c.id === img.category)?.label}
                </span>
                <span className="block text-sm font-medium" style={{ color: "#F6F8FC" }}>
                  {img.caption}
                </span>
              </div>
              <span
                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(245,240,232,0.15)", color: "#F6F8FC", backdropFilter: "blur(6px)" }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {current && openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col lightbox-in"
          style={{ background: "rgba(8,14,7,0.96)" }}
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={close}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 md:px-8 py-4" onClick={(e) => e.stopPropagation()}>
            <span className="text-sm tabular-nums" style={{ color: "rgba(245,240,232,0.6)" }}>
              {openIndex + 1} / {visible.length}
            </span>
            <button
              onClick={close}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ color: "#F6F8FC" }}
              aria-label="Close gallery"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Image stage */}
          <div
            className="relative flex-1 flex items-center justify-center px-4 md:px-20 min-h-0"
            onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
              touchStartX.current = null;
            }}
          >
            <img
              key={current.file}
              src={galleryFull(current.file)}
              alt={current.alt}
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />

            {visible.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-colors hover:bg-white/20"
                  style={{ background: "rgba(255,255,255,0.08)", color: "#F6F8FC" }}
                  aria-label="Previous photo"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-colors hover:bg-white/20"
                  style={{ background: "rgba(255,255,255,0.08)", color: "#F6F8FC" }}
                  aria-label="Next photo"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>

          {/* Caption + thumbnail strip */}
          <div className="px-5 md:px-8 pt-4 pb-5" onClick={(e) => e.stopPropagation()}>
            <p className="text-center text-sm md:text-base mb-4" style={{ color: "#F6F8FC" }}>
              {current.caption}
            </p>
            <div ref={thumbStripRef} className="flex gap-2 overflow-x-auto pb-1 justify-start md:justify-center no-scrollbar">
              {visible.map((img, i) => (
                <button
                  key={img.file}
                  data-thumb={i}
                  onClick={() => setOpenIndex(i)}
                  className="flex-shrink-0 rounded-md overflow-hidden transition-all duration-200"
                  style={{
                    width: "56px",
                    height: "56px",
                    outline: i === openIndex ? "2px solid #3FAE62" : "none",
                    outlineOffset: "2px",
                    opacity: i === openIndex ? 1 : 0.45,
                  }}
                  aria-label={`Show ${img.caption}`}
                >
                  <img src={galleryThumb(img.file)} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
