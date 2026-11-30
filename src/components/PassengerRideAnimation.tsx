"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { JourneyType } from "@/data/business";

interface PassengerRideAnimationProps {
  journeyType: JourneyType;
  selectedVehicle: string;
}

type RidePhase = "arriving" | "boarding" | "cruising";

const PHASE_META: Record<
  RidePhase,
  { step: string; title: string; badge: string }
> = {
  arriving: {
    step: "1",
    title: "Cab Arrives On Time",
    badge: "Doorstep Pickup",
  },
  boarding: {
    step: "2",
    title: "Passenger Sits Comfortably",
    badge: "Clean Cabin",
  },
  cruising: {
    step: "3",
    title: "Smooth, Relaxed Journey",
    badge: "Safe & Punctual",
  },
};

export function PassengerRideAnimation({
  journeyType,
  selectedVehicle,
}: PassengerRideAnimationProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<RidePhase>("cruising");

  useEffect(() => {
    if (prefersReduced) return;

    let timer: ReturnType<typeof setTimeout>;
    const scheduleNext = (current: RidePhase) => {
      const duration =
        current === "arriving" ? 2400 : current === "boarding" ? 1900 : 4500;
      timer = setTimeout(() => {
        const next: RidePhase =
          current === "arriving"
            ? "boarding"
            : current === "boarding"
            ? "cruising"
            : "arriving";
        setPhase(next);
        scheduleNext(next);
      }, duration);
    };

    // Start gently in arriving phase on mount via micro-timeout
    const startTimer = setTimeout(() => {
      setPhase("arriving");
      scheduleNext("arriving");
    }, 300);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(timer);
    };
  }, [prefersReduced]);

  const activePhase: RidePhase = prefersReduced ? "cruising" : phase;
  const isCruising = activePhase === "cruising";
  const isBoarding = activePhase === "boarding";
  const isArriving = activePhase === "arriving";
  const isWedding = selectedVehicle.toLowerCase().includes("wedding");
  const isSuvOrMpv =
    selectedVehicle.toLowerCase().includes("ertiga") ||
    selectedVehicle.toLowerCase().includes("innova");

  return (
    <div className="overflow-hidden rounded-2xl border border-[#0a192f]/15 bg-gradient-to-br from-[#081528] via-[#0e2240] to-[#15315b] p-4 text-white shadow-xl">
      {/* Header Row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#eab308]/20 text-[#facc15]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#facc15]">
            {journeyType === "Local" ? "Local Patna Ride" : "Outstation Journey"}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.span
            key={activePhase}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.25 }}
            className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-100"
          >
            {PHASE_META[activePhase].badge}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Animated SVG Scene */}
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#071324]">
        <svg
          viewBox="0 0 460 195"
          className="block h-auto w-full"
          role="img"
          aria-label="Friendly animation of a passenger boarding and sitting comfortably inside a Blue Pro Cab"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#071324" />
              <stop offset="70%" stopColor="#122b4f" />
              <stop offset="100%" stopColor="#1b3a66" />
            </linearGradient>
            <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FACC15" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          {/* Sky */}
          <rect width="460" height="195" fill="url(#skyGrad)" />

          {/* Soft Stars / Ambient Dots */}
          <circle cx="52" cy="30" r="1.4" fill="#FDE047" opacity="0.7" />
          <circle cx="140" cy="22" r="1.2" fill="#FFFFFF" opacity="0.5" />
          <circle cx="275" cy="28" r="1.5" fill="#FDE047" opacity="0.6" />
          <circle cx="385" cy="20" r="1.2" fill="#FFFFFF" opacity="0.5" />

          {/* Drifting Clouds */}
          <motion.g
            animate={isCruising && !prefersReduced ? { x: [0, -55, 0] } : { x: 0 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            opacity="0.22"
          >
            <ellipse cx="95" cy="45" rx="28" ry="9" fill="#CBD5E1" />
            <ellipse cx="112" cy="41" rx="18" ry="8" fill="#CBD5E1" />
            <ellipse cx="340" cy="38" rx="32" ry="9" fill="#CBD5E1" />
            <ellipse cx="360" cy="34" rx="18" ry="8" fill="#CBD5E1" />
          </motion.g>

          {/* Scrolling City Skyline (Local) or Hills & Trees (Outstation) */}
          <motion.g
            animate={
              isCruising && !prefersReduced
                ? { x: [0, -160] }
                : { x: 0 }
            }
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            opacity="0.32"
          >
            {journeyType === "Local" ? (
              <g fill="#64748B">
                {/* Repeated Patna-inspired skyline */}
                {[0, 160, 320, 480].map((offset) => (
                  <g key={offset} transform={`translate(${offset}, 0)`}>
                    <rect x="12" y="96" width="24" height="48" rx="2" />
                    <path d="M52 144 C52 110, 88 110, 88 144 Z" />
                    <rect x="102" y="104" width="22" height="40" rx="2" />
                    <rect x="132" y="114" width="18" height="30" rx="2" />
                  </g>
                ))}
              </g>
            ) : (
              <g>
                {[0, 160, 320, 480].map((offset) => (
                  <g key={offset} transform={`translate(${offset}, 0)`}>
                    <path
                      d="M0 144 Q40 105 85 144 T165 144 Z"
                      fill="#475569"
                    />
                    <circle cx="132" cy="126" r="10" fill="#334155" />
                    <rect x="130" y="132" width="4" height="12" fill="#1E293B" />
                  </g>
                ))}
              </g>
            )}
          </motion.g>

          {/* Road Surface */}
          <rect x="0" y="144" width="460" height="51" fill="#0F172A" />
          <line
            x1="0"
            y1="144"
            x2="460"
            y2="144"
            stroke="#334155"
            strokeWidth="2"
          />

          {/* Moving Dashed Lane Markings */}
          <motion.g
            animate={
              isCruising && !prefersReduced ? { x: [0, -64] } : { x: 0 }
            }
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          >
            {[-32, 32, 96, 160, 224, 288, 352, 416, 480].map((xPos) => (
              <rect
                key={xPos}
                x={xPos}
                y="167"
                width="34"
                height="4"
                rx="2"
                fill="#EAB308"
                opacity="0.85"
              />
            ))}
          </motion.g>

          {/* Pickup Marker Pin (visible when arriving/boarding) */}
          <motion.g
            animate={{
              opacity: isArriving || isBoarding ? 1 : 0,
              y: isArriving || isBoarding ? 0 : 8,
            }}
            transition={{ duration: 0.35 }}
          >
            <circle cx="88" cy="116" r="10" fill="#EAB308" opacity="0.25" />
            <path
              d="M88 94 C81 94 76 99 76 106 C76 115 88 127 88 127 C88 127 100 115 100 106 C100 99 95 94 88 94 Z"
              fill="#FACC15"
            />
            <circle cx="88" cy="106" r="4" fill="#0A192F" />
          </motion.g>

          {/* Friendly Standing Passenger (visible outside before sitting inside) */}
          <motion.g
            initial={false}
            animate={
              isArriving
                ? { x: 0, y: 0, opacity: 1, scale: 1 }
                : isBoarding
                ? { x: 56, y: -4, opacity: 0, scale: 0.88 }
                : { x: 56, y: -4, opacity: 0, scale: 0.88 }
            }
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Suitcase */}
            <rect
              x="73"
              y="128"
              width="12"
              height="16"
              rx="2.5"
              fill="#EAB308"
              stroke="#0A192F"
              strokeWidth="1.2"
            />
            <rect x="76.5" y="122" width="5" height="6" rx="1" fill="none" stroke="#FACC15" strokeWidth="1.5" />
            {/* Legs */}
            <rect x="93" y="130" width="4" height="14" rx="2" fill="#1E293B" />
            <rect x="99" y="130" width="4" height="14" rx="2" fill="#1E293B" />
            {/* Torso */}
            <rect x="90" y="109" width="16" height="23" rx="6" fill="#38BDF8" />
            {/* Friendly waving arm */}
            <motion.path
              d="M105 113 L116 103"
              stroke="#FDBA74"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={
                isArriving && !prefersReduced
                  ? { rotate: [0, -16, 6, -16, 0] }
                  : { rotate: 0 }
              }
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ transformOrigin: "105px 113px" }}
            />
            {/* Head */}
            <circle cx="98" cy="100" r="8" fill="#FDBA74" />
            {/* Hair */}
            <path d="M90 99 C90 92, 106 92, 106 99 C103 95, 93 95, 90 99 Z" fill="#0F172A" />
            {/* Smile */}
            <path d="M96 102 Q99 105 102 102" fill="none" stroke="#0F172A" strokeWidth="1.4" strokeLinecap="round" />
          </motion.g>

          {/* Animated Cab Group (slides in on arriving, gentle bounce on cruising) */}
          <motion.g
            initial={false}
            animate={
              isCruising && !prefersReduced
                ? { x: 0, y: [0, -2.2, 0] }
                : isArriving
                ? { x: 0, y: 0 }
                : { x: 0, y: -1 }
            }
            transition={
              isCruising
                ? { duration: 0.7, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.55, ease: "easeOut" }
            }
          >
            {/* Ground Shadow */}
            <ellipse
              cx="248"
              cy="154"
              rx="105"
              ry="7"
              fill="#020617"
              opacity="0.65"
            />

            {/* Headlight Beam */}
            <polygon points="344,122 435,108 435,146 344,136" fill="url(#beamGrad)" />

            {/* Taxi Roof Sign */}
            <rect
              x="222"
              y={isSuvOrMpv ? "69" : "74"}
              width="38"
              height="11"
              rx="4"
              fill="#FACC15"
              stroke="#0A192F"
              strokeWidth="1.5"
            />
            <text
              x="241"
              y={isSuvOrMpv ? "77.2" : "82.2"}
              textAnchor="middle"
              fontSize="7"
              fontWeight="800"
              fill="#0A192F"
              fontFamily="sans-serif"
            >
              CAB
            </text>

            {/* Car Cabin / Roof */}
            {isSuvOrMpv ? (
              <path
                d="M152 114 L168 80 L282 80 L306 114 Z"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
            ) : (
              <path
                d="M164 114 L188 84 L276 84 L306 114 Z"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
            )}

            {/* Rear Window (Passenger Seated Here!) */}
            <path
              d={
                isSuvOrMpv
                  ? "M162 111 L174 86 L224 86 L224 111 Z"
                  : "M174 111 L194 89 L228 89 L228 111 Z"
              }
              fill="url(#glassGrad)"
            />

            {/* Front Window (Chauffeur Seated Here!) */}
            <path
              d={
                isSuvOrMpv
                  ? "M232 111 L232 86 L278 86 L296 111 Z"
                  : "M235 111 L235 89 L272 89 L295 111 Z"
              }
              fill="url(#glassGrad)"
            />

            {/* Friendly Seated Passenger Inside Rear Window */}
            <motion.g
              initial={false}
              animate={
                isArriving
                  ? { opacity: 0, y: 10, scale: 0.85 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{ duration: 0.45, delay: isBoarding ? 0.25 : 0 }}
            >
              {/* Seat headrest */}
              <rect x="184" y="94" width="10" height="15" rx="4" fill="#1E3A8A" />
              {/* Passenger torso */}
              <path d="M188 106 Q198 103 206 112 L186 112 Z" fill="#0284C7" />
              {/* Diagonal Seatbelt */}
              <line x1="189" y1="104" x2="203" y2="112" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" />
              {/* Passenger head with gentle happy bob */}
              <motion.g
                animate={
                  isCruising && !prefersReduced
                    ? { rotate: [-2, 3, -2] }
                    : { rotate: 0 }
                }
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "198px 98px" }}
              >
                <circle cx="198" cy="98" r="6.5" fill="#FDBA74" />
                <path d="M191.5 97 C192 91, 204 91, 204.5 97 C201 94, 194 94, 191.5 97 Z" fill="#0F172A" />
                <circle cx="201" cy="97.5" r="0.9" fill="#0F172A" />
                <path d="M198 100.5 Q200.5 102.5 203 100.5" fill="none" stroke="#0F172A" strokeWidth="1.2" strokeLinecap="round" />
              </motion.g>
              {/* Happy comfort wave/hand */}
              <motion.circle
                cx="211"
                cy="106"
                r="2.4"
                fill="#FDBA74"
                animate={
                  isCruising && !prefersReduced
                    ? { y: [0, -2, 0] }
                    : { y: 0 }
                }
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            </motion.g>

            {/* Friendly Chauffeur Inside Front Window */}
            <g>
              <rect x="242" y="95" width="9" height="14" rx="3" fill="#0F294E" />
              <path d="M245 106 Q256 103 263 112 L244 112 Z" fill="#0A192F" />
              <circle cx="255" cy="98" r="6.2" fill="#FDBA74" />
              {/* Driver cap/hair */}
              <path d="M249 96 C250 90, 261 90, 262 96 Z" fill="#0A192F" />
              <rect x="255" y="94.5" width="8" height="2" rx="1" fill="#FACC15" />
              {/* Steering wheel */}
              <line x1="268" y1="111" x2="274" y2="103" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Lower Car Body */}
            <path
              d="M142 126 Q142 114 156 113 L318 113 Q342 115 346 128 L346 138 Q346 142 340 142 L148 142 Q142 142 142 137 Z"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1.2"
            />

            {/* Navy & Gold Brand Accent Stripe */}
            <rect x="148" y="126" width="192" height="6" rx="3" fill="#0A192F" />
            <rect x="158" y="128" width="172" height="2" rx="1" fill="#EAB308" />

            {/* Subtle Door Highlight when Boarding */}
            <motion.rect
              x="176"
              y="114"
              width="52"
              height="25"
              rx="4"
              fill="#FACC15"
              animate={{ opacity: isBoarding ? [0.1, 0.32, 0.1] : 0 }}
              transition={{ duration: 0.9, repeat: isBoarding ? Infinity : 0 }}
            />

            {/* Wedding Floral Hood Accent when Wedding Car is selected */}
            {isWedding && (
              <g>
                <path
                  d="M306 113 Q324 116 338 122"
                  stroke="#FDE047"
                  strokeWidth="2.5"
                  fill="none"
                />
                <circle cx="322" cy="115" r="4" fill="#FACC15" />
                <circle cx="318" cy="113" r="2.5" fill="#FFFFFF" />
                <circle cx="326" cy="114" r="2.5" fill="#FFFFFF" />
              </g>
            )}

            {/* Headlight & Taillight */}
            <rect x="339" y="121" width="7" height="6" rx="2" fill="#FEF08A" />
            <rect x="142" y="121" width="5" height="6" rx="2" fill="#EF4444" />

            {/* Front & Rear Wheels with Spinning Spokes */}
            {[182, 304].map((wheelX) => (
              <g key={wheelX}>
                <circle cx={wheelX} cy="142" r="14" fill="#0F172A" />
                <circle cx={wheelX} cy="142" r="9.5" fill="#CBD5E1" />
                <motion.g
                  animate={
                    isCruising && !prefersReduced ? { rotate: 360 } : { rotate: 0 }
                  }
                  transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: `${wheelX}px 142px` }}
                >
                  <line
                    x1={wheelX - 7}
                    y1="142"
                    x2={wheelX + 7}
                    y2="142"
                    stroke="#0A192F"
                    strokeWidth="2"
                  />
                  <line
                    x1={wheelX}
                    y1={142 - 7}
                    x2={wheelX}
                    y2={142 + 7}
                    stroke="#0A192F"
                    strokeWidth="2"
                  />
                </motion.g>
                <circle cx={wheelX} cy="142" r="3" fill="#EAB308" />
              </g>
            ))}
          </motion.g>
        </svg>
      </div>

      {/* Interactive Phase Stepper */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {(["arriving", "boarding", "cruising"] as RidePhase[]).map((key) => {
          const isActive = activePhase === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setPhase(key)}
              className={`rounded-xl px-2.5 py-2 text-left transition-all ${
                isActive
                  ? "bg-[#eab308] text-[#0a192f] shadow-sm"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                Step {PHASE_META[key].step}
              </p>
              <p className="truncate text-xs font-bold">
                {PHASE_META[key].title}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

