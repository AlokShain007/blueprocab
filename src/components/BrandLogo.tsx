import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isLightText = variant === "light";

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab308] rounded-lg"
      aria-label="Blue Pro Cab Home"
    >
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#16335e] to-[#0a192f] ring-1 ring-[#eab308]/40 shadow-md transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          className="h-6 w-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M8 20.5L11 13.5C11.6 12.2 12.8 11.4 14.2 11.4H21.8C23.2 11.4 24.4 12.2 25 13.5L28 20.5"
            stroke="#60A5FA"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="6.5"
            y="19.5"
            width="23"
            height="7.5"
            rx="2.5"
            fill="#0F294E"
            stroke="#FACC15"
            strokeWidth="1.8"
          />
          <rect x="14.5" y="7.5" width="7" height="2.8" rx="1.4" fill="#FACC15" />
          <circle cx="11.5" cy="23.2" r="1.6" fill="#FACC15" />
          <circle cx="24.5" cy="23.2" r="1.6" fill="#FACC15" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            isLightText ? "text-white" : "text-[#0a192f]"
          }`}
        >
          Blue <span className="text-[#eab308]">Pro</span> Cab
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isLightText ? "text-slate-300" : "text-slate-500"
          }`}
        >
          Patna • Bihar
        </span>
      </div>
    </a>
  );
}

