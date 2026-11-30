"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, CheckCircle2, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO, IMAGES } from "@/data/business";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Founder & Brand Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-6">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src={IMAGES.founderMunna}
                  alt="Munna Kumar, Founder of Blue Pro Cab in Patna"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a192f]/95 via-[#0a192f]/65 to-transparent p-5 pt-14">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#facc15]">
                    {BUSINESS_INFO.founderTitle}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-white">
                    {BUSINESS_INFO.legalName}
                  </h3>
                  <p className="text-sm text-slate-200">{BUSINESS_INFO.name}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0a192f] px-4 py-3 text-white">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <BadgeCheck className="h-4 w-4 text-[#facc15]" />
                  <span className="font-medium">Verified GST Business</span>
                </div>
                <span className="font-mono text-xs font-semibold tracking-wider text-[#facc15]">
                  {BUSINESS_INFO.gstNumber}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Story & Verified Details */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0a192f] shadow-sm">
              About {BUSINESS_INFO.name}
            </div>

            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl">
              Dependable Mobility Rooted in{" "}
              <span className="text-[#ca8a04]">Patna, Bihar</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Founded by <strong className="text-[#0a192f]">{BUSINESS_INFO.legalName}</strong>{" "}
              and operating from Anisabad, Patna,{" "}
              <strong className="text-[#0a192f]">{BUSINESS_INFO.name}</strong> delivers
              clean, punctual, and professionally managed taxi services for both
              daily city commutes and long-distance outstation travel across India.
            </p>

            {/* Core Pillars from Brand Material */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ca8a04]">
                  Service Standard
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BUSINESS_INFO.pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-[#0a192f]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#ca8a04]" />
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ca8a04]">
                  Driving Ethos
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BUSINESS_INFO.values.map((val) => (
                    <span
                      key={val}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0a192f] px-3 py-1 text-sm font-semibold text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#facc15]" />
                      {val}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Office & Direct Line */}
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#ca8a04]" />
                <div>
                  <p className="text-sm font-bold text-[#0a192f]">
                    Patna Head Office
                  </p>
                  <p className="text-sm text-slate-600">
                    {BUSINESS_INFO.addressLine}
                  </p>
                </div>
              </div>
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0a192f] px-4 py-2.5 text-sm font-bold text-[#facc15] transition hover:bg-[#112545]"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

