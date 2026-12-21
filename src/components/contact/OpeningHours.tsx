"use client";

import { useEffect, useState } from "react";

// Hours in Kenya time (Africa/Nairobi). day: 0 = Sunday … 6 = Saturday
const HOURS = [
  { label: "Monday – Friday", days: [1, 2, 3, 4, 5], open: 8, close: 17, text: "8:00 AM – 5:00 PM" },
  { label: "Saturday", days: [6], open: 9, close: 13, text: "9:00 AM – 1:00 PM" },
  { label: "Sunday", days: [0], open: 0, close: 0, text: "Closed" },
];

function nairobiNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Nairobi",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value || "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: Number(get("hour")) % 24 + Number(get("minute")) / 60 };
}

export default function OpeningHours({ dark = false }: { dark?: boolean }) {
  const [now, setNow] = useState<{ day: number; hour: number } | null>(null);

  useEffect(() => {
    setNow(nairobiNow());
    const t = setInterval(() => setNow(nairobiNow()), 60_000);
    return () => clearInterval(t);
  }, []);

  const today = now ? HOURS.find((h) => h.days.includes(now.day)) : null;
  const isOpen = !!(now && today && today.close > 0 && now.hour >= today.open && now.hour < today.close);

  const text = dark ? "#ffffff" : "var(--navy-900)";
  const sub = dark ? "rgba(221,229,245,0.65)" : "var(--muted)";

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: sub }}>
          Opening hours · Kenya time
        </span>
        {now && (
          <span
            className="flex-shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-2.5 py-1"
            style={{
              background: isOpen ? "rgba(63,174,98,0.18)" : "rgba(221,229,245,0.12)",
              color: isOpen ? "#3fae62" : sub,
            }}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? "animate-pulse" : ""}`} style={{ background: isOpen ? "#3fae62" : sub }} />
            {isOpen ? "Open now" : "Closed now"}
          </span>
        )}
      </div>
      <ul className="space-y-2.5">
        {HOURS.map((h) => {
          const isToday = now ? h.days.includes(now.day) : false;
          return (
            <li key={h.label} className="flex items-center justify-between text-sm">
              <span style={{ color: text, fontWeight: isToday ? 600 : 400 }}>
                {h.label}
                {isToday && <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider" style={{ color: "#3fae62" }}>Today</span>}
              </span>
              <span style={{ color: h.close === 0 ? sub : text }}>{h.text}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
