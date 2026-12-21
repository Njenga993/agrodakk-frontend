"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  {
    number: 10,
    suffix: "+",
    label: "Years in agribusiness",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    number: 2000,
    suffix: "+",
    label: "Happy customers",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    number: 50,
    suffix: "+",
    label: "Local farming partners",
    icon: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21",
  },
  {
    number: 10,
    suffix: "+",
    label: "International partners",
    icon: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418",
  },
];

function AnimatedCounter({ target, suffix = "", started }: { target: number; suffix?: string; started: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let start: number;
    let frame: number;
    const duration = 1800;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, started]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 -mt-16 md:-mt-20">
        <div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 rounded-3xl bg-white overflow-hidden"
          style={{ boxShadow: "0 30px 60px -25px rgba(5,40,124,0.28)", border: "1px solid var(--line)" }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={[
                "group flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-5 md:p-8 transition-colors hover:bg-[#f1f4fb] border-[#e3e8f0]",
                i < 2 ? "border-b lg:border-b-0" : "",
                i % 2 === 0 ? "border-r" : "",
                i === 1 ? "lg:border-r" : "",
                i === 3 ? "" : "lg:border-r",
              ].join(" ")}
            >
              <span
                className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-[#0e6d2f] group-hover:text-white"
                style={{ background: "var(--green-50)", color: "var(--green)" }}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                </svg>
              </span>
              <div>
                <div
                  className="font-display tabular-nums leading-none"
                  style={{ fontSize: "clamp(1.6rem, 3vw, 2.3rem)", color: "var(--navy)" }}
                >
                  <AnimatedCounter target={s.number} suffix={s.suffix} started={visible} />
                </div>
                <div className="text-xs md:text-sm mt-1.5" style={{ color: "var(--muted)" }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
