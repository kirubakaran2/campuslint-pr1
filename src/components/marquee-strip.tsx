"use client";

import { useRef } from "react";

const BRANDS = [
  "EduTech",
  "Global Academy",
  "Peak Schools",
  "Nova Institute",
  "Brightfield",
  "Summit Learning",
  "Crest Academy",
  "Horizon Schools",
];

export default function MarqueeStrip() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full py-6 bg-white border-t border-slate-100 overflow-hidden relative">

      {/* Fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      {/* Label */}
      <p className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">
        Trusted by leading institutions
      </p>

      {/* Scrolling track */}
      <div
        ref={marqueeRef}
        className="flex gap-12 w-max animate-[marquee_22s_linear_infinite] hover:[animation-play-state:paused]"
      >
        {[...BRANDS, ...BRANDS].map((brand, i) => (
          <div
            key={`${brand}-${i}`}
            className="flex items-center gap-2.5 text-slate-400 font-semibold text-base shrink-0 cursor-default select-none hover:text-blue-600 transition-colors duration-200"
          >
            {/* Logo placeholder square */}
            <div className="w-5 h-5 rounded bg-slate-200 group-hover:bg-blue-100 transition-colors" />
            {brand}
          </div>
        ))}
      </div>
    </div>
  );
}
