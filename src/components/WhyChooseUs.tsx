"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Armchair,
  Building2,
  PlaneTakeoff,
  Route,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { VERIFIED_METRICS, WHY_CHOOSE_ITEMS } from "@/data/business";

const WHY_ICONS = {
  armchair: Armchair,
  shieldCheck: ShieldCheck,
  route: Route,
  planeTakeoff: PlaneTakeoff,
  building2: Building2,
  sparkles: Sparkles,
};

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      if (prefersReduced) {
        setDisplay(target);
        return;
      }
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#0a192f] py-16 text-white sm:py-24"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#eab308]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#eab308]/35 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#facc15]">
              Why Choose Blue Pro Cab
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Built Around{" "}
              <span className="gold-gradient-text">
                Comfort, Punctuality & Trust
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300 sm:text-lg">
              Every ride is backed by direct owner accountability, verified GST
              registration, and well-kept vehicles ready for Patna streets and
              national highways.
            </p>
          </motion.div>

          {/* Verified Spec Counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="grid grid-cols-3 gap-3 lg:col-span-5"
          >
            {VERIFIED_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center backdrop-blur-sm"
              >
                <p className="font-display text-2xl font-extrabold text-[#facc15] sm:text-3xl">
                  <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-1 text-xs font-bold text-white">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {metric.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 6 Cards Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[item.iconName];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#eab308]/50 hover:bg-white/[0.09]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#eab308]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eab308]/15 text-[#facc15] ring-1 ring-[#eab308]/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
