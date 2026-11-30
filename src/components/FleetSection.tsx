"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { FLEET_VEHICLES, FleetVehicle } from "@/data/business";

interface FleetSectionProps {
  selectedVehicleLabel: string;
  onBookVehicle: (vehicleLabel: string) => void;
}

export function FleetSection({
  selectedVehicleLabel,
  onBookVehicle,
}: FleetSectionProps) {
  const handleSelectVehicle = (vehicle: FleetVehicle) => {
    onBookVehicle(vehicle.label);
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="fleet"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0a192f] shadow-sm">
              Our Fleet
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl">
              Clean, Well-Maintained{" "}
              <span className="text-[#ca8a04]">Vehicles</span>
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Choose from compact sedans, spacious family SUVs, highway MPVs,
              and luxury wedding cars tailored to your trip.
            </p>
          </div>

          <a
            href="#booking"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#0a192f]/15 bg-white px-5 py-3 text-sm font-bold text-[#0a192f] shadow-sm transition hover:border-[#eab308] hover:bg-[#0a192f] hover:text-white md:self-auto"
          >
            Jump to Booking Form
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Responsive 4-Card Showcase */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FLEET_VEHICLES.map((vehicle, index) => {
            const isSelected = selectedVehicleLabel === vehicle.label;
            const isLuxury = vehicle.category === "Luxury";

            return (
              <motion.article
                key={vehicle.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                  isSelected
                    ? "border-[#eab308] ring-2 ring-[#eab308]/35 shadow-2xl shadow-yellow-500/10"
                    : "border-slate-200/90 shadow-lg shadow-slate-900/5 hover:border-[#eab308]/70 hover:shadow-2xl hover:shadow-slate-900/10"
                }`}
              >
                {/* Studio Vehicle Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={vehicle.image}
                    alt={`${vehicle.name} ${vehicle.category} available at Blue Pro Cab Patna`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                  {/* Category Pill */}
                  <div className="absolute left-3.5 top-3.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm ${
                        isLuxury
                          ? "bg-[#eab308] text-[#0a192f]"
                          : "bg-[#0a192f]/90 text-white backdrop-blur-sm"
                      }`}
                    >
                      {isLuxury && <Sparkles className="h-3 w-3" />}
                      {vehicle.category}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-extrabold text-[#0a192f]">
                      {vehicle.name}
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#ca8a04]">
                      {vehicle.category}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {vehicle.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {vehicle.idealFor.map((useCase) => (
                      <li
                        key={useCase}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#ca8a04]" />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <motion.button
                      type="button"
                      onClick={() => handleSelectVehicle(vehicle)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                        isSelected
                          ? "bg-[#eab308] text-[#0a192f] shadow-md shadow-yellow-500/20"
                          : "bg-[#0a192f] text-white group-hover:bg-[#112545] group-hover:text-[#facc15]"
                      }`}
                    >
                      <span>
                        {isSelected ? "Selected • Book Below" : "Book This Vehicle"}
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

