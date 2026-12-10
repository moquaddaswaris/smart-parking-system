"use client";

import { useEffect, useRef, useState } from "react";

type LandmarkKey = "rotunda" | "plaza" | "portal" | "crest";

interface LandmarkInfo {
  title: string;
  subtitle: string;
}

const LANDMARK_DETAILS: Record<LandmarkKey, LandmarkInfo> = {
  rotunda: {
    title: "RGIPT Admin Rotunda",
    subtitle: "Round Sandstone Dome & Central Pillars",
  },
  plaza: {
    title: "RG Plaza Steps",
    subtitle: "Terraced Steps & Courtyard Bushes",
  },
  portal: {
    title: "Campus Archway",
    subtitle: "Circular Window & Sky Arch",
  },
  crest: {
    title: "RGIPT · Jais",
    subtitle: "Campus Smart Parking",
  },
};

export default function RgiptCampusBackdrop() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeLandmark, setActiveLandmark] = useState<LandmarkKey | null>(null);
  const [crestAngle, setCrestAngle] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const applyTilt = () => {
      rafId = 0;
      stage.style.setProperty("--tilt-x", `${targetX.toFixed(2)}deg`);
      stage.style.setProperty("--tilt-y", `${targetY.toFixed(2)}deg`);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * 5.5;
      targetY = ny * 4.5;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyTilt);
      }
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyTilt);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleLandmark = (key: LandmarkKey) => {
    setActiveLandmark((prev) => (prev === key ? null : key));
    if (key === "crest") {
      setCrestAngle((prev) => (prev + 45) % 360);
    }
  };

  return (
    <div
      ref={stageRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden rgipt-3d-stage select-none"
      aria-label="RGIPT Campus Cartoon 3D and 2D Interactive Backdrop"
    >
      {/* Light Sunny Warm Ambient Wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            "radial-gradient(circle at 84% 16%, rgba(247, 228, 198, 0.45), transparent 45%), radial-gradient(circle at 14% 84%, rgba(212, 122, 94, 0.14), transparent 45%)",
        }}
      />

      {/* 3D Perspective Floor Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[-18%] bottom-0 h-[42vh] rgipt-floor-grid opacity-65"
      />

      {/* 3D INTERACTIVE CARTOON LAYER */}
      <div aria-hidden="true" className="absolute inset-0 rgipt-3d-plane">
        {/* TOP-RIGHT: Cartoon 3D Round RGIPT Admin Building with Top-Center & Front Hollow Cavity */}
        <div
          className={`absolute -right-11 sm:-right-1 lg:right-2 top-20 sm:top-24 motion-safe:transition-transform motion-safe:duration-500 ease-out ${
            activeLandmark === "rotunda" ? "scale-105 opacity-95" : "opacity-85 sm:opacity-90"
          }`}
          style={{
            transform: `translate3d(0, 0, ${activeLandmark === "rotunda" ? "50px" : "22px"}) rotateY(-8deg) rotateX(4deg)`,
          }}
        >
          <svg
            className="w-56 h-44 sm:w-72 sm:h-52 drop-shadow-[5px_7px_0px_rgba(92,59,36,0.16)]"
            viewBox="0 0 280 205"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Fluffy Cartoon Sky Clouds Behind Building */}
            <g opacity="0.88">
              <path
                d="M22 42 C22 33 32 28 40 32 C44 24 58 25 61 34 C68 34 72 42 68 48 L24 48 C21 48 20 44 22 42 Z"
                fill="#FFFFFF"
                stroke="#C9B199"
                strokeWidth="2"
              />
              <path
                d="M214 34 C214 27 222 23 229 26 C233 19 245 20 248 28 C254 28 257 34 254 39 L216 39 C213 39 213 36 214 34 Z"
                fill="#FFFFFF"
                stroke="#C9B199"
                strokeWidth="2"
              />
            </g>

            {/* Cartoon Ground Shadow Oval */}
            <ellipse cx="140" cy="186" rx="114" ry="12" fill="#8C6443" fillOpacity="0.2" />

            {/* DEEP HOLLOW CENTRAL CAVITY (Sky + Far Opposite Courtyard Wall Seen Through Building) */}
            <g>
              {/* Sky visible through center opening */}
              <rect x="94" y="64" width="92" height="114" fill="#CBE2EE" />

              {/* Far-side opposite inner curved wall inside the hollow courtyard */}
              <path
                d="M116 90 L164 90 L164 174 L116 174 Z"
                fill="#EBD4B4"
                stroke="#5C3B24"
                strokeWidth="2"
              />
              <rect x="116" y="148" width="48" height="26" fill="#9E7962" stroke="#5C3B24" strokeWidth="1.8" />
              {/* Center pass-through sky portal on the far wall */}
              <rect x="133" y="102" width="14" height="72" rx="1.5" fill="#D5EAF5" stroke="#5C3B24" strokeWidth="2" />

              {/* Left Interior Angled Cavity Wall (3D Depth) */}
              <path
                d="M94 64 L116 78 L116 174 L94 178 Z"
                fill="#DFC098"
                stroke="#5C3B24"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M94 134 L116 144 L116 174 L94 178 Z"
                fill="#8C6852"
                stroke="#5C3B24"
                strokeWidth="2"
              />
              {/* Shaded doorway & inner slit on left cavity wall */}
              <path d="M101 114 L109 119 L109 175 L101 177 Z" fill="#5C3E2C" />
              <path d="M111 94 L114 96 L114 136 L111 135 Z" fill="#437D89" />

              {/* Right Interior Angled Cavity Wall (3D Depth) */}
              <path
                d="M186 64 L164 78 L164 174 L186 178 Z"
                fill="#D4B187"
                stroke="#5C3B24"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M186 134 L164 144 L164 174 L186 178 Z"
                fill="#7D5C48"
                stroke="#5C3B24"
                strokeWidth="2"
              />
              {/* Shaded doorway alcove on right cavity wall */}
              <path d="M171 119 L179 114 L179 177 L171 175 Z" fill="#5C3E2C" />

              {/* Angled Coffered Portico Underside Ceiling */}
              <path
                d="M94 64 L186 64 L164 78 L116 78 Z"
                fill="#BA916A"
                stroke="#5C3B24"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <line x1="124" y1="64" x2="128" y2="78" stroke="#7A563B" strokeWidth="1.4" opacity="0.5" />
              <line x1="140" y1="64" x2="140" y2="78" stroke="#7A563B" strokeWidth="1.4" opacity="0.5" />
              <line x1="156" y1="64" x2="152" y2="78" stroke="#7A563B" strokeWidth="1.4" opacity="0.5" />

              {/* Deeper Inner Recessed Columns inside Cavity */}
              <rect x="125" y="78" width="6.5" height="96" rx="2.5" fill="#E6CCA9" stroke="#5C3B24" strokeWidth="1.8" />
              <rect x="148.5" y="78" width="6.5" height="96" rx="2.5" fill="#E6CCA9" stroke="#5C3B24" strokeWidth="1.8" />

              {/* Cute Cartoon Palm & Courtyard Shrubs inside the Cavity */}
              <g>
                <circle cx="122" cy="166" r="7" fill="#5D9A43" stroke="#3D6B2A" strokeWidth="1.8" />
                <circle cx="131" cy="163" r="8" fill="#77BD59" stroke="#3D6B2A" strokeWidth="1.8" />
                <circle cx="141" cy="167" r="7" fill="#63A348" stroke="#3D6B2A" strokeWidth="1.8" />
                <circle cx="155" cy="165" r="7.5" fill="#77BD59" stroke="#3D6B2A" strokeWidth="1.8" />
              </g>

              {/* Front Tall Cartoon Sandstone Columns */}
              <rect x="108" y="68" width="10.5" height="109" rx="4" fill="#FCECD4" stroke="#5C3B24" strokeWidth="2.5" />
              <rect x="110.5" y="71" width="3" height="103" rx="1.5" fill="#FFFFFF" opacity="0.72" />
              <rect x="161.5" y="68" width="10.5" height="109" rx="4" fill="#FCECD4" stroke="#5C3B24" strokeWidth="2.5" />
              <rect x="164" y="71" width="3" height="103" rx="1.5" fill="#FFFFFF" opacity="0.72" />
            </g>

            {/* OUTER ROUND SANDSTONE DRUM SHELL (Top Arch + Left & Right Curved Wings) */}
            {/* Top Continuous Header Crown with Open Top-Center Ring Cavity */}
            <path
              d="M24 54 C24 36 256 36 256 54 L256 68 L186 68 L186 64 L94 64 L94 68 L24 68 Z"
              fill="#F5E1C0"
              stroke="#5C3B24"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <ellipse
              cx="140"
              cy="49"
              rx="116"
              ry="14"
              fill="#FFEED6"
              stroke="#5C3B24"
              strokeWidth="2.8"
            />
            {/* Top-Center Hollow Courtyard Cavity Opening in the Roof Ring */}
            <ellipse
              cx="140"
              cy="49"
              rx="64"
              ry="7.5"
              fill="#CBE2EE"
              stroke="#5C3B24"
              strokeWidth="2.4"
            />
            {/* Inner Ring Wall Crescent Visible Inside Top Cavity */}
            <path
              d="M78 49 C92 43 188 43 202 49 C185 46 95 46 78 49 Z"
              fill="#D4B187"
            />

            {/* Left Curved Wing Wall */}
            <path
              d="M24 62 L94 62 L94 178 C64 177 38 174 24 168 Z"
              fill="#F5E1C0"
              stroke="#5C3B24"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M50 63 C70 63 82 63 93 63 L93 176 C75 176 62 175 50 173 Z"
              fill="#FFF4E1"
              fillOpacity="0.6"
            />
            <path
              d="M24 128 C48 134 72 135 94 135 L94 178 C64 177 38 174 24 168 Z"
              fill="#9E7962"
              stroke="#5C3B24"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Right Curved Wing Wall */}
            <path
              d="M186 62 L256 62 L256 168 C242 174 216 177 186 178 Z"
              fill="#EED6B2"
              stroke="#5C3B24"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M186 135 C208 135 232 134 256 128 L256 168 C242 174 216 177 186 178 Z"
              fill="#947059"
              stroke="#5C3B24"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Left Wing: 4 Foreshortened Cartoon Teal Glass Slits */}
            <g>
              <rect x="34" y="75" width="5.5" height="84" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="45" y="75" width="7" height="86" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="58" y="75" width="9" height="88" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="73" y="75" width="11" height="32" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="73" y="114" width="11" height="51" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <line x1="60" y1="84" x2="65" y2="79" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
              <line x1="75" y1="84" x2="81" y2="79" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
              <line x1="75" y1="124" x2="81" y2="119" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            </g>

            {/* Right Wing: 4 Symmetrical Cartoon Teal Glass Slits */}
            <g>
              <rect x="196" y="75" width="11" height="32" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="196" y="114" width="11" height="51" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="213" y="75" width="9" height="88" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="228" y="75" width="7" height="86" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <rect x="240.5" y="75" width="5.5" height="84" rx="2" fill="#437D89" stroke="#5C3B24" strokeWidth="2" />
              <line x1="198" y1="84" x2="204" y2="79" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
              <line x1="215" y1="84" x2="220" y2="79" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            </g>
          </svg>
        </div>

        {/* BOTTOM-LEFT: Cartoon 3D RG Plaza Steps & Puffy Bushes */}
        <div
          className={`absolute -left-6 sm:left-5 lg:left-8 bottom-14 sm:bottom-18 motion-safe:transition-transform motion-safe:duration-500 ease-out ${activeLandmark === "plaza" ? "scale-105 opacity-95" : "opacity-80 sm:opacity-90"
            }`}
          style={{
            transform: `translate3d(0, 0, ${activeLandmark === "plaza" ? "44px" : "18px"}) rotateY(12deg) rotateX(6deg)`,
          }}
        >
          <svg
            className="w-44 h-36 sm:w-52 sm:h-40 drop-shadow-[4px_6px_0px_rgba(92,59,36,0.16)]"
            viewBox="0 0 210 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cartoon Terracotta Brick Planter Wall */}
            <rect x="18" y="28" width="150" height="34" rx="6" fill="#D47A5E" stroke="#5C3B24" strokeWidth="2.8" />
            <line x1="22" y1="40" x2="164" y2="40" stroke="#7D3E2B" strokeWidth="1.6" strokeDasharray="16 6" opacity="0.55" />
            <line x1="28" y1="51" x2="160" y2="51" stroke="#7D3E2B" strokeWidth="1.6" strokeDasharray="14 8" opacity="0.55" />

            {/* Fluffy Cartoon Courtyard Shrubs */}
            <g>
              <circle cx="42" cy="27" r="12" fill="#63A348" stroke="#3D6B2A" strokeWidth="2.5" />
              <circle cx="56" cy="22" r="14" fill="#77BD59" stroke="#3D6B2A" strokeWidth="2.5" />
              <circle cx="71" cy="27" r="11" fill="#63A348" stroke="#3D6B2A" strokeWidth="2.5" />
              <circle cx="54" cy="17" r="4" fill="#A5E087" />

              <circle cx="132" cy="28" r="10" fill="#63A348" stroke="#3D6B2A" strokeWidth="2.5" />
              <circle cx="145" cy="24" r="11.5" fill="#77BD59" stroke="#3D6B2A" strokeWidth="2.5" />
            </g>

            {/* Chunky Cascading Cream-Sandstone Steps */}
            <g>
              <rect x="18" y="64" width="136" height="18" rx="4" fill="#FFF2DE" stroke="#5C3B24" strokeWidth="2.5" />
              <rect x="134" y="64" width="20" height="18" rx="3" fill="#D47A5E" stroke="#5C3B24" strokeWidth="2.5" />

              <rect x="18" y="84" width="152" height="18" rx="4" fill="#FAE8CC" stroke="#5C3B24" strokeWidth="2.5" />
              <rect x="150" y="84" width="20" height="18" rx="3" fill="#D47A5E" stroke="#5C3B24" strokeWidth="2.5" />

              <rect x="18" y="104" width="168" height="18" rx="4" fill="#F4DCBA" stroke="#5C3B24" strokeWidth="2.5" />
              <rect x="166" y="104" width="20" height="18" rx="3" fill="#D47A5E" stroke="#5C3B24" strokeWidth="2.5" />

              <rect x="18" y="124" width="182" height="20" rx="5" fill="#ECD0A6" stroke="#5C3B24" strokeWidth="2.8" />
              <rect x="180" y="124" width="20" height="20" rx="4" fill="#D47A5E" stroke="#5C3B24" strokeWidth="2.8" />
            </g>
          </svg>
        </div>

        {/* UPPER-LEFT: Playful Cartoon 3D Round RGIPT Coin Crest */}
        <div
          className={`hidden md:block absolute left-8 lg:left-14 top-28 motion-safe:transition-transform motion-safe:duration-500 ease-out ${activeLandmark === "crest" ? "opacity-95 scale-110" : "opacity-80"
            }`}
          style={{
            transform: `translate3d(0, 0, ${activeLandmark === "crest" ? "36px" : "14px"}) rotate(${crestAngle}deg)`,
          }}
        >
          <div className="w-20 h-20 rounded-full border-[3px] border-[#5c3b24] bg-gradient-to-br from-[#fff5e4] to-[#ecd2ab] shadow-[4px_5px_0_rgba(92,59,36,0.18)] flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#8c5e3c]/60 flex flex-col items-center justify-center">
              <span className="text-[11px] font-black tracking-[0.18em] text-[#5c3b24]">
                RGIPT
              </span>
              <span className="text-[8px] font-extrabold tracking-widest text-[#8c5e3c] mt-0.5">
                JAIS
              </span>
            </div>
          </div>
        </div>

        {/* LOWER-RIGHT: Cartoon Circular Window Archway */}
        <div
          className={`hidden md:flex absolute right-10 lg:right-16 bottom-24 motion-safe:transition-transform motion-safe:duration-500 ease-out items-center justify-center ${activeLandmark === "portal" ? "scale-110 opacity-95" : "opacity-80"
            }`}
          style={{
            transform: `translate3d(0, 0, ${activeLandmark === "portal" ? "40px" : "16px"}) rotateY(-10deg)`,
          }}
        >
          <div className="w-24 h-28 rounded-t-3xl rounded-b-xl border-[3px] border-[#5c3b24] bg-gradient-to-b from-[#fae7cb] to-[#dfc095] shadow-[4px_5px_0_rgba(92,59,36,0.18)] flex items-center justify-center">
            <div className="w-13 h-13 rounded-full border-[3.5px] border-[#5c3b24] bg-[#CBE1EC] flex items-center justify-center relative overflow-hidden">
              <div className="w-12 h-[2px] bg-[#5c3b24]/40" />
              <div className="absolute -top-1 -left-1 w-6 h-6 rounded-full bg-white/55" />
            </div>
          </div>
        </div>
      </div>

      {/* 2D INTERACTIVE CAMPUS LANDMARK NODES (Wide Desktop Gutters with Zero Card Overlap) */}
      <div className="hidden xl:block">
        {/* Top-Left 2D Interactive Crest Node */}
        <button
          type="button"
          onClick={() => toggleLandmark("crest")}
          aria-label="Interact with RGIPT Crest"
          aria-pressed={activeLandmark === "crest"}
          className={`pointer-events-auto absolute left-5 top-20 flex items-center gap-2 rounded-full border-2 px-2.5 py-1.5 text-[10px] font-black tracking-wide shadow-[2px_3px_0_rgba(92,59,36,0.16)] motion-safe:transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer ${activeLandmark === "crest"
            ? "bg-primary text-white border-[#4a2e1b]"
            : "bg-card text-foreground border-[#5c3b24]/70 hover:border-primary"
            }`}
        >
          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>RGIPT</span>
        </button>

        {/* Bottom-Left 2D Interactive Plaza Steps Node */}
        <button
          type="button"
          onClick={() => toggleLandmark("plaza")}
          aria-label="Highlight RG Plaza Terraced Steps"
          aria-pressed={activeLandmark === "plaza"}
          className={`pointer-events-auto absolute left-5 bottom-16 flex items-center gap-2 rounded-full border-2 px-2.5 py-1.5 text-[10px] font-black tracking-wide shadow-[2px_3px_0_rgba(92,59,36,0.16)] motion-safe:transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer ${activeLandmark === "plaza"
            ? "bg-primary text-white border-[#4a2e1b]"
            : "bg-card text-foreground border-[#5c3b24]/70 hover:border-primary"
            }`}
        >
          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M3 19h18M5 15h14M7 11h10M9 7h6" />
          </svg>
          <span>RG Plaza</span>
        </button>

        {/* Top-Right 2D Interactive Rotunda Node */}
        <button
          type="button"
          onClick={() => toggleLandmark("rotunda")}
          aria-label="Highlight RGIPT Admin Rotunda"
          aria-pressed={activeLandmark === "rotunda"}
          className={`pointer-events-auto absolute right-5 top-20 flex items-center gap-2 rounded-full border-2 px-2.5 py-1.5 text-[10px] font-black tracking-wide shadow-[2px_3px_0_rgba(92,59,36,0.16)] motion-safe:transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer ${activeLandmark === "rotunda"
            ? "bg-primary text-white border-[#4a2e1b]"
            : "bg-card text-foreground border-[#5c3b24]/70 hover:border-primary"
            }`}
        >
          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M4 20h16V8c0-3-4-4-8-4s-8 1-8 4v12Z" />
            <path d="M10 10v10M14 10v10" />
          </svg>
          <span>Rotunda</span>
        </button>

        {/* Bottom-Right 2D Interactive Circular Portal Node */}
        <button
          type="button"
          onClick={() => toggleLandmark("portal")}
          aria-label="Highlight RGIPT Circular Archway"
          aria-pressed={activeLandmark === "portal"}
          className={`pointer-events-auto absolute right-5 bottom-16 flex items-center gap-2 rounded-full border-2 px-2.5 py-1.5 text-[10px] font-black tracking-wide shadow-[2px_3px_0_rgba(92,59,36,0.16)] motion-safe:transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer ${activeLandmark === "portal"
            ? "bg-primary text-white border-[#4a2e1b]"
            : "bg-card text-foreground border-[#5c3b24]/70 hover:border-primary"
            }`}
        >
          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <rect x="5" y="4" width="14" height="16" rx="3" />
            <circle cx="12" cy="12" r="4" />
          </svg>
          <span>Archway</span>
        </button>

        {/* Compact Cartoon Callout Pill */}
        {activeLandmark && (
          <div className="pointer-events-auto fixed bottom-4 left-5 z-20 rounded-xl border-2 border-[#5c3b24]/75 bg-card/95 px-3 py-2 shadow-[3px_4px_0_rgba(92,59,36,0.18)] backdrop-blur-sm">
            <p className="text-[11px] font-black text-foreground">
              {LANDMARK_DETAILS[activeLandmark].title}
            </p>
            <p className="text-[10px] font-semibold text-muted">
              {LANDMARK_DETAILS[activeLandmark].subtitle}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
