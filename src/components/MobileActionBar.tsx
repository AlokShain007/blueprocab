"use client";

import React from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/business";

export function MobileActionBar() {
  const waHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to book a taxi.`
  );

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0a192f]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS_INFO.telHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-2.5 py-2.5 text-xs font-bold text-white active:scale-95"
        >
          <Phone className="h-4 w-4 text-[#facc15]" />
          <span>Call Now</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-2.5 py-2.5 text-xs font-bold text-white shadow-sm active:scale-95"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#booking"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#eab308] px-2.5 py-2.5 text-xs font-extrabold text-[#0a192f] shadow-sm active:scale-95"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book Ride</span>
        </a>
      </div>
    </div>
  );
}

