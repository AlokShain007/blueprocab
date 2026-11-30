"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { BUSINESS_INFO, IMAGES } from "@/data/business";

gsap.registerPlugin(ScrollTrigger);

const TRUST_INDICATORS = [
  { label: "Comfortable Rides", icon: Sparkles },
  { label: "Professional Drivers", icon: UserCheck },
  { label: "Reliable Service", icon: ShieldCheck },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !bgWrapRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle ambient zoom on mount
      gsap.fromTo(
        bgWrapRef.current,
        { scale: 1.09 },
        {
          scale: 1.02,
          duration: 2.2,
          ease: "power2.out",
        }
      );

      // Gentle parallax shift on scroll
      gsap.to(bgWrapRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#06101f] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Parallax Background Image */}
      <div
        ref={bgWrapRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src={IMAGES.heroBg}
          alt="Blue Pro Cab executive sedan on a modern city highway at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[65%_center]"
        />
      </div>

      {/* Multi-layer editorial navy gradient for high contrast & legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06101f]/95 via-[#0a192f]/80 to-[#0a192f]/35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06101f] via-transparent to-[#06101f]/55"
        aria-hidden="true"
      />

      {/* Subtle Floating Decorative Accents */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-12 top-32 hidden h-56 w-56 rounded-full bg-[#eab308]/10 blur-3xl lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/3 bottom-24 hidden h-40 w-40 rounded-full bg-sky-400/10 blur-3xl lg:block"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Location & Brand Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#eab308]/35 bg-[#0a192f]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#facc15]" />
            <span className="text-xs font-semibold tracking-wide text-slate-100 sm:text-sm">
              {BUSINESS_INFO.name} • Anisabad, Patna, Bihar
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Your Journey,{" "}
            <span className="gold-gradient-text block sm:inline">
              Our Priority
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-xl"
          >
            {BUSINESS_INFO.subtitle}. Clean, punctual sedans, SUVs, MPVs, and
            luxury wedding cars serving Patna and destinations across India.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#facc15] to-[#eab308] px-7 py-4 text-base font-bold text-[#0a192f] shadow-xl shadow-yellow-500/20 transition-all hover:shadow-yellow-500/35"
            >
              <span>Book Your Ride</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href={BUSINESS_INFO.telHref}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-base font-semibold text-white backdrop-blur-md transition-colors hover:border-[#eab308]/60 hover:bg-white/15"
            >
              <Phone className="h-5 w-5 text-[#facc15]" />
              <span>Call Now • {BUSINESS_INFO.phoneDisplay}</span>
            </motion.a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3 sm:gap-5"
          >
            {TRUST_INDICATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a192f]/65 px-3.5 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-[#facc15]" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Verified Service Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-[#0a192f]/75 p-4 backdrop-blur-md sm:grid-cols-4 sm:gap-6 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#facc15]" />
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                8 Hrs / 80 KM
              </p>
              <p className="text-xs text-slate-300">Patna City Tour Plan</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#facc15]" />
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                All Over India
              </p>
              <p className="text-xs text-slate-300">Ranchi, Kolkata & More</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#facc15]" />
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                4 Vehicle Classes
              </p>
              <p className="text-xs text-slate-300">Dzire, Ertiga, Innova & Wedding</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#facc15]" />
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                GST Registered
              </p>
              <p className="text-xs text-slate-300 tabular-nums">
                {BUSINESS_INFO.gstNumber}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

