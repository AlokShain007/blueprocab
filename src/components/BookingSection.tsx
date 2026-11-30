"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Car,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  FLEET_VEHICLES,
  JourneyType,
} from "@/data/business";
import { PassengerRideAnimation } from "./PassengerRideAnimation";

interface BookingSectionProps {
  selectedVehicle: string;
  onVehicleChange: (vehicleLabel: string) => void;
  journeyType: JourneyType;
  onJourneyTypeChange: (type: JourneyType) => void;
  dropLocation: string;
  onDropLocationChange: (value: string) => void;
}

export function BookingSection({
  selectedVehicle,
  onVehicleChange,
  journeyType,
  onJourneyTypeChange,
  dropLocation,
  onDropLocationChange,
}: BookingSectionProps) {
  const [pickup, setPickup] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengerName, setPassengerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [minDate, setMinDate] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);
  const [handoffSummary, setHandoffSummary] = useState<string | null>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const today = new Date().toISOString().split("T")[0];
      setMinDate(today);
      setTravelDate((prev) => prev || today);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedPickup = pickup.trim();
    const trimmedDrop = dropLocation.trim();
    const trimmedName = passengerName.trim();
    const cleanedPhone = mobileNumber.replace(/\D/g, "");

    if (!trimmedPickup || !trimmedDrop || !travelDate || !trimmedName) {
      setErrorMsg("Please fill in pickup, drop location, travel date, and your name.");
      return;
    }

    if (cleanedPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (returnDate && returnDate < travelDate) {
      setErrorMsg("Return date cannot be earlier than the travel date.");
      return;
    }

    const lines = [
      `Hello ${BUSINESS_INFO.name}, I would like to book a taxi:`,
      ``,
      `*Passenger Name:* ${trimmedName}`,
      `*Mobile Number:* ${mobileNumber.trim()}`,
      `*Journey Type:* ${journeyType}`,
      `*Vehicle:* ${selectedVehicle}`,
      `*Pickup Location:* ${trimmedPickup}`,
      `*Drop Location:* ${trimmedDrop}`,
      `*Travel Date:* ${travelDate}`,
      returnDate ? `*Return Date:* ${returnDate}` : null,
    ].filter(Boolean);

    const message = lines.join("\n");
    const waUrl = buildWhatsAppUrl(message);

    setHandoffUrl(waUrl);
    setHandoffSummary(message);

    const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.href = waUrl;
    }
  };

  return (
    <section id="booking" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Guide */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-slate-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0a192f]">
              Book Your Ride
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl">
              Quick WhatsApp{" "}
              <span className="text-[#ca8a04]">Taxi Booking</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Enter your journey details to generate a pre-filled WhatsApp
              booking request directly with{" "}
              <strong className="text-[#0a192f]">{BUSINESS_INFO.name}</strong>.
              You will speak directly with our Patna dispatch team—no middlemen.
            </p>

            {/* Friendly Passenger Ride Animation */}
            <div className="mt-6">
              <PassengerRideAnimation
                journeyType={journeyType}
                selectedVehicle={selectedVehicle}
              />
            </div>

            {/* Quick Vehicle Chips */}
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                Selected Vehicle
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {FLEET_VEHICLES.map((v) => {
                  const active = selectedVehicle === v.label;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => onVehicleChange(v.label)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        active
                          ? "bg-[#0a192f] text-[#facc15] shadow-sm"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-[#0a192f]/40"
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct Call Fallback Card */}
            <div className="mt-5 rounded-2xl bg-[#0a192f] p-6 text-white shadow-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#facc15]">
                Need Immediate Assistance?
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Prefer calling directly for airport pickups, urgent local rides,
                or wedding car arrangements?
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#eab308] px-4 py-2.5 text-sm font-bold text-[#0a192f] transition hover:bg-[#facc15]"
                >
                  <Phone className="h-4 w-4" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_INFO.name}, I would like to inquire about booking a cab.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#facc15]" />
                  Direct WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-8"
            >
              {/* Journey Type Segmented Toggle */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Journey Type
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3 rounded-2xl bg-slate-100 p-1.5">
                  {(["Local", "Outstation"] as JourneyType[]).map((type) => {
                    const active = journeyType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => onJourneyTypeChange(type)}
                        className={`rounded-xl py-2.5 text-sm font-bold transition-all ${
                          active
                            ? "bg-[#0a192f] text-[#facc15] shadow-md"
                            : "text-slate-600 hover:text-[#0a192f]"
                        }`}
                      >
                        {type === "Local" ? "Local (Patna)" : "Outstation"}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {/* Pickup Location */}
                <div>
                  <label
                    htmlFor="pickup-location"
                    className="block text-sm font-semibold text-[#0a192f]"
                  >
                    Pickup Location <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="pickup-location"
                      type="text"
                      required
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="e.g. Anisabad / Patna Airport"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-[#0a192f] placeholder:text-slate-400 focus:border-[#0a192f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#eab308]/40"
                    />
                  </div>
                </div>

                {/* Drop Location */}
                <div>
                  <label
                    htmlFor="drop-location"
                    className="block text-sm font-semibold text-[#0a192f]"
                  >
                    Drop Location <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#ca8a04]" />
                    <input
                      id="drop-location"
                      type="text"
                      required
                      value={dropLocation}
                      onChange={(e) => onDropLocationChange(e.target.value)}
                      placeholder="e.g. Ranchi / Kolkata / City Tour"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-[#0a192f] placeholder:text-slate-400 focus:border-[#0a192f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#eab308]/40"
                    />
                  </div>
                </div>

                {/* Travel Date */}
                <div>
                  <label
                    htmlFor="travel-date"
                    className="block text-sm font-semibold text-[#0a192f]"
                  >
                    Travel Date <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="travel-date"
                      type="date"
                      required
                      min={minDate}
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-[#0a192f] focus:border-[#0a192f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#eab308]/40"
                    />
                  </div>
                </div>

                {/* Return Date (Optional) */}
                <div>
                  <label
                    htmlFor="return-date"
                    className="block text-sm font-semibold text-[#0a192f]"
                  >
                    Return Date{" "}
                    <span className="text-xs font-normal text-slate-500">
                      (Optional)
                    </span>
                  </label>
                  <div className="relative mt-1.5">
                    <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="return-date"
                      type="date"
                      min={travelDate || minDate}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-[#0a192f] focus:border-[#0a192f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#eab308]/40"
                    />
                  </div>
                </div>

                {/* Vehicle Selection */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="vehicle-select"
                    className="block text-sm font-semibold text-[#0a192f]"
                  >
                    Vehicle Selection <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <Car className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <select
                      id="vehicle-select"
                      value={selectedVehicle}
                      onChange={(e) => onVehicleChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-4 text-sm font-medium text-[#0a192f] focus:border-[#0a192f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#eab308]/40"
                    >
                      {FLEET_VEHICLES.map((v) => (
                        <option key={v.id} value={v.label}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Passenger Name */}
                <div>
                  <label
                    htmlFor="passenger-name"
                    className="block text-sm font-semibold text-[#0a192f]"
                  >
                    Passenger Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="passenger-name"
                      type="text"
                      required
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-[#0a192f] placeholder:text-slate-400 focus:border-[#0a192f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#eab308]/40"
                    />
                  </div>
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="mobile-number"
                    className="block text-sm font-semibold text-[#0a192f]"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="mobile-number"
                      type="tel"
                      required
                      inputMode="numeric"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-[#0a192f] placeholder:text-slate-400 focus:border-[#0a192f] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#eab308]/40"
                    />
                  </div>
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                >
                  {errorMsg}
                </p>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#facc15] to-[#eab308] px-6 py-4 text-base font-extrabold text-[#0a192f] shadow-lg shadow-yellow-500/20 transition-all hover:shadow-xl hover:shadow-yellow-500/30"
              >
                <Send className="h-5 w-5" />
                <span>Continue to WhatsApp Booking</span>
              </motion.button>

              <p className="mt-3 text-center text-xs text-slate-500">
                Clicking submit opens WhatsApp ({BUSINESS_INFO.phoneDisplay})
                with your pre-filled trip details to complete your inquiry.
              </p>

              {/* Transparent WhatsApp Handoff Box (never a fake booking confirmation) */}
              {handoffUrl && handoffSummary && (
                <div className="mt-5 rounded-2xl border border-[#eab308]/45 bg-amber-50/70 p-4 text-sm text-[#0a192f]">
                  <p className="font-bold">
                    WhatsApp message prepared for {BUSINESS_INFO.name}:
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-white p-3 font-sans text-xs text-slate-700 border border-amber-200/70">
                    {handoffSummary}
                  </pre>
                  <a
                    href={handoffUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#0a192f] px-4 py-2.5 text-xs font-bold text-[#facc15] transition hover:bg-[#112545]"
                  >
                    <span>Open WhatsApp Chat Now</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
