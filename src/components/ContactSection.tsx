"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";

export function ContactSection() {
  const quickWhatsApp = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to inquire about a taxi in Patna.`
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0a192f] shadow-sm">
            Contact Us
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl">
            Visit or Reach{" "}
            <span className="text-[#ca8a04]">{BUSINESS_INFO.name}</span>
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Reach us directly by phone or WhatsApp, or visit our dispatch office
            on New ByPass Road, Anisabad, Patna.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a192f] text-[#facc15]">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0a192f]">
                Phone & Direct Call
              </h3>
              <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0a192f] tabular-nums">
                {BUSINESS_INFO.phoneDisplay}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Direct line to {BUSINESS_INFO.name} dispatch in Patna.
              </p>
            </div>

            <a
              href={BUSINESS_INFO.telHref}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0a192f] px-4 py-3 text-sm font-bold text-[#facc15] transition hover:bg-[#112545]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </motion.div>

          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eab308] text-[#0a192f]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0a192f]">
                WhatsApp Booking
              </h3>
              <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0a192f] tabular-nums">
                {BUSINESS_INFO.phoneFormatted}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Send your pickup, drop, and date on WhatsApp for quick coordination.
              </p>
            </div>

            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#eab308] px-4 py-3 text-sm font-bold text-[#0a192f] transition hover:bg-[#facc15]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Office Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            whileHover={{ y: -4 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a192f] text-[#facc15]">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-xl font-bold text-[#0a192f]">
                Office Address
              </h3>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0a192f]">
                {BUSINESS_INFO.addressLine}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {BUSINESS_INFO.cityState} • PIN {BUSINESS_INFO.pinCode}
              </p>
            </div>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-[#0a192f]/20 bg-slate-50 px-4 py-3 text-sm font-bold text-[#0a192f] transition hover:border-[#0a192f] hover:bg-[#0a192f] hover:text-white"
            >
              <Navigation className="h-4 w-4" />
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Location & GST Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0a192f] via-[#0e2240] to-[#132d54] p-6 text-white shadow-xl sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eab308]/15 text-[#facc15] ring-1 ring-[#eab308]/35">
              <BadgeCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#facc15]">
                Registered Patna Taxi Operator
              </p>
              <h3 className="font-display mt-1 text-lg font-bold text-white sm:text-xl">
                {BUSINESS_INFO.name} • Proprietor: {BUSINESS_INFO.legalName}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                GST Registration Number:{" "}
                <span className="font-mono font-semibold text-white">
                  {BUSINESS_INFO.gstNumber}
                </span>{" "}
                • {BUSINESS_INFO.addressLine}
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#eab308] px-5 py-3 text-sm font-bold text-[#0a192f] transition hover:bg-[#facc15]"
          >
            View Location on Map
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

