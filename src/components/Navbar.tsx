"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a192f]/95 backdrop-blur-md shadow-lg shadow-slate-950/20 border-b border-white/10"
          : "bg-gradient-to-b from-[#06101f]/85 via-[#06101f]/50 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo variant="light" />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative rounded-lg px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS_INFO.telHref}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition-all hover:border-[#eab308]/60 hover:bg-white/10"
          >
            <Phone className="h-4 w-4 text-[#facc15]" />
            <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <motion.a
            href="#booking"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#facc15] to-[#eab308] px-5 py-2.5 text-sm font-bold text-[#0a192f] shadow-md shadow-yellow-500/20 transition-shadow hover:shadow-lg hover:shadow-yellow-500/30"
          >
            Book Now
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#booking"
            className="rounded-lg bg-[#eab308] px-3 py-1.5 text-xs font-bold text-[#0a192f] shadow-sm"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#0a192f]/98 backdrop-blur-lg lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="rounded-xl px-4 py-3 text-base font-medium text-slate-100 transition hover:bg-white/10 hover:text-[#facc15]"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3">
                <a
                  href={BUSINESS_INFO.telHref}
                  onClick={handleLinkClick}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4 text-[#facc15]" />
                  Call Now
                </a>
                <a
                  href="#booking"
                  onClick={handleLinkClick}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#eab308] px-4 py-3 text-sm font-bold text-[#0a192f]"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

