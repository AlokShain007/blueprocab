import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  LOCAL_SERVICES,
  NAV_LINKS,
  OUTSTATION_SERVICES,
} from "@/data/business";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#06101f] pb-24 pt-16 text-slate-300 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {BUSINESS_INFO.tagline}. Reliable local and outstation taxi
              services in Patna, Bihar with clean vehicles and professional
              drivers.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-slate-200">
                <Phone className="h-4 w-4 shrink-0 text-[#facc15]" />
                <a
                  href={BUSINESS_INFO.telHref}
                  className="font-semibold tabular-nums hover:text-[#facc15]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#facc15]" />
                <span>{BUSINESS_INFO.addressLine}</span>
              </div>
            </div>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.name}, I would like to book a taxi.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#eab308]/40 bg-[#eab308]/10 px-4 py-2 text-xs font-bold text-[#facc15] transition hover:bg-[#eab308] hover:text-[#0a192f]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Booking
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition hover:text-[#facc15]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="font-semibold text-[#facc15] transition hover:underline"
                >
                  Book Your Ride
                </a>
              </li>
            </ul>
          </div>

          {/* Local Taxi Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Local Taxi Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LOCAL_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition hover:text-[#facc15]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Outstation Taxi Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Outstation Taxi Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {OUTSTATION_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 transition hover:text-[#facc15]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} (
            {BUSINESS_INFO.legalName}). All rights reserved.
          </p>
          <p className="font-mono text-slate-400">
            GSTIN: {BUSINESS_INFO.gstNumber} • {BUSINESS_INFO.cityState}
          </p>
        </div>
      </div>
    </footer>
  );
}

