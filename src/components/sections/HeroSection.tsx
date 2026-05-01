"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Fingerprint, Wifi, MapPin, Shield } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import HeroScrollDemo from "@/components/container-scroll-animation-demo";

// Animated counter hook
function useCounter(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const TECH_PILLS = [
  { icon: Fingerprint, label: "Biometrics" },
  { icon: Wifi, label: "RFID" },
  { icon: MapPin, label: "GPS Geo-fence" },
  { icon: Shield, label: "Tamper-proof" },
];

const STATS = [
  { value: 15, suffix: "+", label: "Hours saved/month", duration: 1400 },
  { value: 100, suffix: "+", label: "Institutions trust us", duration: 1800 },
  { value: 99, suffix: "%", label: "Accuracy rate", duration: 1600 },
  { value: 0, suffix: "", label: "Manual errors", duration: 800 },
];

const BRANDS = ["EduTech", "Global Academy", "Peak Schools", "Nova Institute", "Brightfield"];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="pt-40 pb-20 relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white"
      >
        {/* Refined grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b820_1px,transparent_1px),linear-gradient(to_bottom,#94a3b820_1px,transparent_1px)] bg-[size:32px_32px]" />

        {/* Radial fade over grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,transparent_40%,white_100%)]" />

        {/* Primary glow */}
        <div className="absolute top-[-60px] left-1/2 -translate-x-1/2 w-[560px] h-[380px] bg-blue-500/12 rounded-full blur-[130px] pointer-events-none" />

        {/* Secondary accent glow */}
        <div className="absolute top-[20%] right-[-80px] w-[280px] h-[280px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[0px] left-[-60px] w-[240px] h-[240px] bg-cyan-400/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center relative z-10">

          {/* Badge — slides down */}
          <div
            className="transition-all duration-700 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(-16px)",
            }}
          >
            <Badge className="mb-6 inline-flex items-center gap-2 px-5 py-2 text-xs font-bold tracking-widest uppercase rounded-full bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-100 transition cursor-default select-none">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
              </span>
              School Edition v1.0 — Now Live
            </Badge>
          </div>

          {/* Headline — fades up with stagger */}
          <h1
            className="text-[2.6rem] sm:text-6xl md:text-[5.25rem] font-extrabold tracking-[-0.03em] text-slate-900 leading-[1.03] mb-6 transition-all duration-700 delay-100 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
            }}
          >
            Smart Attendance,{" "}
            <br className="hidden sm:block" />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                Zero Manual Work.
              </span>
              {/* Underline accent */}
              <span
                className="absolute -bottom-1.5 left-0 h-[3px] bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full transition-all duration-1000 delay-700"
                style={{ width: visible ? "100%" : "0%" }}
              />
            </span>
          </h1>

          {/* Subtext */}
          <p
            className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-8 leading-relaxed font-medium transition-all duration-700 delay-200 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            Automate attendance with Biometrics, RFID &amp; GPS. Save{" "}
            <span className="text-slate-800 font-semibold">15+ hours/month</span>{" "}
            per teacher and eliminate human errors completely.
          </p>

          {/* Technology pills */}
          <div
            className="flex flex-wrap justify-center gap-2.5 mb-10 transition-all duration-700 delay-300 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
            }}
          >
            {TECH_PILLS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-full shadow-sm hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition-all duration-200 cursor-default"
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14 transition-all duration-700 delay-[350ms] ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
            }}
          >
            <Button
              size="lg"
              className="group relative bg-blue-600 hover:bg-blue-700 text-white rounded-full px-9 py-6 text-base shadow-xl shadow-blue-500/30 hover:-translate-y-1 hover:shadow-blue-500/40 transition-all duration-200 flex items-center gap-2 font-semibold overflow-hidden"
            >
              {/* Shimmer sweep */}
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              Get Free Demo
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="group rounded-full px-9 py-6 text-base flex items-center gap-2.5 border-slate-200 font-semibold text-slate-700 bg-white/70 backdrop-blur-sm hover:bg-white hover:border-slate-300 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            >
              <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 group-hover:bg-blue-50 transition-colors">
                <Play className="w-3 h-3 fill-slate-600 group-hover:fill-blue-600 transition-colors ml-0.5" />
              </span>
              Watch 2-min Demo
            </Button>
          </div>

          {/* Animated Stats Row */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-16 transition-all duration-700 delay-[400ms] ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
            }}
          >
            {STATS.map(({ value, suffix, label, duration }) => {
              const count = useCounter(value, duration, visible);
              return (
                <div
                  key={label}
                  className="bg-white/80 backdrop-blur border border-slate-100 rounded-2xl px-4 py-4 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-200"
                >
                  <p className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                    {count}{suffix}
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5 leading-snug">{label}</p>
                </div>
              );
            })}
          </div>

          {/* Social Proof */}
          <div
            className="flex flex-col items-center gap-4 transition-all duration-700 delay-500 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(12px)",
            }}
          >
            <div className="flex items-center gap-3">
              {/* Avatar stack */}
              <div className="flex -space-x-2.5">
                {["#3B82F6", "#6366F1", "#14B8A6", "#F59E0B"].map((color, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p className="text-sm font-semibold text-slate-500">
                Trusted by <span className="text-slate-800">100+</span> institutions worldwide
              </p>
            </div>

            {/* Marquee brand strip */}
            <div className="relative w-full max-w-lg overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
              <div className="flex gap-8 animate-[marquee_18s_linear_infinite] whitespace-nowrap">
                {[...BRANDS, ...BRANDS].map((brand, i) => (
                  <div
                    key={`${brand}-${i}`}
                    className="flex items-center gap-2 text-slate-400 font-semibold text-sm shrink-0 hover:text-slate-600 transition-colors"
                  >
                    <div className="w-4 h-4 bg-slate-300 rounded-sm" />
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll Demo */}
      <section className="relative overflow-hidden w-full -mt-24">
        <HeroScrollDemo />
      </section>
    </>
  );
}