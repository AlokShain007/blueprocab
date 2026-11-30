"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Briefcase,
  Clock,
  Compass,
  Globe,
  Luggage,
  MapPin,
  Plane,
  Repeat,
} from "lucide-react";
import {
  JourneyType,
  LOCAL_SERVICES,
  OUTSTATION_SERVICES,
  ServiceItem,
} from "@/data/business";

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (journeyType: JourneyType, suggestedDrop?: string) => void;
}

const SERVICE_ICONS = {
  compass: Compass,
  clock: Clock,
  plane: Plane,
  briefcase: Briefcase,
  globe: Globe,
  mapPin: MapPin,
  repeat: Repeat,
  luggage: Luggage,
};

function ServiceCard({
  item,
  variant,
  index,
  onSelect,
}: {
  item: ServiceItem;
  variant: "light" | "navy";
  index: number;
  onSelect: () => void;
}) {
  const Icon = SERVICE_ICONS[item.iconName];
  const isNavy = variant === "navy";

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      className={`group flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
        isNavy
          ? "border-white/10 bg-white/[0.06] hover:border-[#eab308]/60 hover:bg-white/10"
          : "border-slate-200/90 bg-slate-50/75 hover:border-[#0a192f]/30 hover:bg-white hover:shadow-md"
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
            isNavy
              ? "bg-[#eab308]/15 text-[#facc15] ring-1 ring-[#eab308]/30"
              : "bg-[#0a192f] text-[#facc15]"
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4
              className={`font-display text-base font-bold ${
                isNavy ? "text-white" : "text-[#0a192f]"
              }`}
            >
              {item.title}
            </h4>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                isNavy
                  ? "bg-[#eab308]/20 text-[#fde047]"
                  : "bg-[#eab308]/20 text-[#854d0e]"
              }`}
            >
              {item.tag}
            </span>
          </div>
          <p
            className={`mt-1 text-sm leading-relaxed ${
              isNavy ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {item.description}
          </p>
        </div>
      </div>

      <span
        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
          isNavy
            ? "bg-white/10 text-slate-300 group-hover:bg-[#eab308] group-hover:text-[#0a192f]"
            : "bg-slate-200/70 text-[#0a192f] group-hover:bg-[#0a192f] group-hover:text-[#facc15]"
        }`}
        aria-hidden="true"
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </motion.button>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".services-panel", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleServiceSelect = (item: ServiceItem) => {
    let dropSuggestion: string | undefined;
    if (item.id === "patna-ranchi") dropSuggestion = "Ranchi";
    else if (item.id === "patna-kolkata") dropSuggestion = "Kolkata";
    else if (item.id === "city-tour") dropSuggestion = "Patna City Tour (8Hrs / 80KM)";
    onSelectService(item.journeyType, dropSuggestion);
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-slate-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0a192f]">
            Our Taxi Services
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl">
            Tailored Rides for{" "}
            <span className="text-[#ca8a04]">Patna & Beyond</span>
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Whether you need an on-time airport transfer in Patna or an
            interstate trip across India, select a service to start your booking.
          </p>
        </motion.div>

        {/* Two Distinct Service Categories */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Local Taxi Services */}
          <div className="services-panel flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <span className="inline-block rounded-full bg-[#eab308]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#854d0e]">
                  Within Patna
                </span>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-[#0a192f]">
                  Local Taxi Services
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a192f] text-[#facc15] shadow-md">
                <Compass className="h-6 w-6" />
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-3.5">
              {LOCAL_SERVICES.map((item, idx) => (
                <ServiceCard
                  key={item.id}
                  item={item}
                  variant="light"
                  index={idx}
                  onSelect={() => handleServiceSelect(item)}
                />
              ))}
            </div>
          </div>

          {/* Outstation Taxi Services */}
          <div className="services-panel relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a192f] via-[#0e2240] to-[#081529] p-6 text-white shadow-2xl shadow-slate-950/20 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#eab308]/10 blur-3xl"
            />
            <div className="relative mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="inline-block rounded-full bg-[#eab308] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0a192f]">
                  Intercity & Pan-India
                </span>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-white">
                  Outstation Taxi Services
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eab308] text-[#0a192f] shadow-md">
                <Globe className="h-6 w-6" />
              </div>
            </div>

            <div className="relative flex flex-1 flex-col gap-3.5">
              {OUTSTATION_SERVICES.map((item, idx) => (
                <ServiceCard
                  key={item.id}
                  item={item}
                  variant="navy"
                  index={idx}
                  onSelect={() => handleServiceSelect(item)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

