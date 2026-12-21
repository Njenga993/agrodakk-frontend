"use client";

import { useState } from "react";

export default function ProductGallery({ images, name, tint }: { images: { url: string; alt: string }[]; name: string; tint: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  const isPhoto = (u: string) => u.startsWith("/images/");

  if (!current) {
    return <div className="aspect-square rounded-[28px]" style={{ background: tint }} />;
  }

  return (
    <div>
      <div className="relative aspect-square rounded-[28px] overflow-hidden" style={{ background: tint }}>
        <img
          key={current.url}
          src={current.url}
          alt={current.alt || name}
          className={"w-full h-full lightbox-img " + (isPhoto(current.url) ? "object-cover" : "object-contain p-8 mix-blend-multiply")}
        />
        {images.length > 1 && (
          <span className="absolute bottom-4 right-4 text-xs font-semibold rounded-full px-3 py-1.5 bg-white/90 tabular-nums" style={{ color: "var(--navy)" }}>
            {active + 1} / {images.length}
          </span>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 mt-4">
          {images.map((img, i) => (
            <button
              key={img.url}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-2xl overflow-hidden transition-all"
              style={{
                background: tint,
                outline: i === active ? "2.5px solid var(--green)" : "1px solid var(--line)",
                outlineOffset: i === active ? "2px" : "0",
                opacity: i === active ? 1 : 0.7,
              }}
            >
              <img src={img.url} alt="" className={"w-full h-full " + (isPhoto(img.url) ? "object-cover" : "object-contain p-2 mix-blend-multiply")} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
