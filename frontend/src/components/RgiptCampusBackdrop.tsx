import { useId } from "react";

export default function RgiptCampusBackdrop() {
  const uid = useId().replace(/:/g, "");
  const ids = {
    drumLeft: `${uid}-drum-left`,
    drumRight: `${uid}-drum-right`,
    drumCrown: `${uid}-drum-crown`,
    plinthLeft: `${uid}-plinth-left`,
    plinthRight: `${uid}-plinth-right`,
    sky: `${uid}-sky`,
    glass: `${uid}-glass`,
    landHalo: `${uid}-land-halo`,
    landBase: `${uid}-land-base`,
    shadow: `${uid}-shadow`,
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle Warm Ambient Highlight Behind Building */}
      <div
        className="absolute -right-24 top-2 h-96 w-96 sm:h-[480px] sm:w-[480px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(247, 228, 198, 0.55) 0%, rgba(247, 228, 198, 0) 70%)",
        }}
      />

      {/* Optimized 3D Round RGIPT Admin Building */}
      <div className="absolute -right-12 top-16 w-60 opacity-30 sm:-right-4 sm:top-20 sm:w-80 sm:opacity-45 lg:right-2 lg:top-18 lg:w-[370px] lg:opacity-75 xl:right-6 xl:w-[440px]">
        <svg
          className="h-auto w-full"
          viewBox="0 0 280 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          focusable="false"
        >
          <defs>
            <linearGradient id={ids.drumLeft} x1="24" y1="110" x2="94" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6CA9F" />
              <stop offset="55%" stopColor="#F6E4C6" />
              <stop offset="100%" stopColor="#FFF5E4" />
            </linearGradient>
            <linearGradient id={ids.drumRight} x1="186" y1="110" x2="256" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5E1C0" />
              <stop offset="55%" stopColor="#EAD0A8" />
              <stop offset="100%" stopColor="#D6B485" />
            </linearGradient>
            <linearGradient id={ids.drumCrown} x1="24" y1="50" x2="256" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EAD0A8" />
              <stop offset="45%" stopColor="#FFF2DA" />
              <stop offset="100%" stopColor="#DFBF92" />
            </linearGradient>
            <linearGradient id={ids.plinthLeft} x1="24" y1="152" x2="94" y2="152" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#85614B" />
              <stop offset="100%" stopColor="#A67E65" />
            </linearGradient>
            <linearGradient id={ids.plinthRight} x1="186" y1="152" x2="256" y2="152" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9C755D" />
              <stop offset="100%" stopColor="#7A5742" />
            </linearGradient>
            <linearGradient id={ids.sky} x1="140" y1="42" x2="140" y2="174" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D7EAF3" />
              <stop offset="100%" stopColor="#BDD8E6" />
            </linearGradient>
            <linearGradient id={ids.glass} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5293A0" />
              <stop offset="100%" stopColor="#356A75" />
            </linearGradient>
            <radialGradient id={ids.landHalo} cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#B8C89E" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#D8CFB8" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#F8F4EE" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={ids.landBase} x1="140" y1="168" x2="140" y2="196" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2E4CC" />
              <stop offset="55%" stopColor="#E1CCB0" />
              <stop offset="100%" stopColor="#CBB290" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient id={ids.shadow} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6B472E" stopOpacity="0.26" />
              <stop offset="70%" stopColor="#6B472E" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#6B472E" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Ground / Land Base Beneath Building */}
          <ellipse cx="140" cy="189" rx="138" ry="25" fill={`url(#${ids.landHalo})`} />
          <ellipse
            cx="140"
            cy="181"
            rx="126"
            ry="14.5"
            fill={`url(#${ids.landBase})`}
            stroke="#6B472E"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          {/* Subtle Lawn Border Accent Along Front Ground Curve */}
          <path
            d="M22 183 C56 196 224 196 258 183"
            stroke="#7B9B63"
            strokeOpacity="0.45"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Soft Ground Contact Shadow */}
          <ellipse cx="140" cy="179" rx="118" ry="10.5" fill={`url(#${ids.shadow})`} />

          {/* Hollow Central Courtyard & Recessed Portico */}
          <g>
            {/* Sky visible through center atrium */}
            <rect x="94" y="64" width="92" height="114" fill={`url(#${ids.sky})`} />

            {/* Far opposite inner curved wall */}
            <rect
              x="116"
              y="88"
              width="48"
              height="86"
              fill="#EBD4B4"
              stroke="#6B472E"
              strokeWidth="1.6"
            />
            <rect
              x="116"
              y="148"
              width="48"
              height="26"
              fill="#9B755E"
              stroke="#6B472E"
              strokeWidth="1.5"
            />
            <rect
              x="133"
              y="102"
              width="14"
              height="72"
              rx="1.5"
              fill={`url(#${ids.sky})`}
              stroke="#6B472E"
              strokeWidth="1.6"
            />

            {/* Left Interior Angled Cavity Wall */}
            <path
              d="M94 64 L116 78 L116 174 L94 178 Z"
              fill="#DFC098"
              stroke="#6B472E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M94 134 L116 144 L116 174 L94 178 Z"
              fill="#8C6852"
              stroke="#6B472E"
              strokeWidth="1.6"
            />
            <path d="M101 114 L109 119 L109 175 L101 177 Z" fill="#5C3E2C" />
            <path d="M111 94 L114 96 L114 136 L111 135 Z" fill="#3E7480" />

            {/* Right Interior Angled Cavity Wall */}
            <path
              d="M186 64 L164 78 L164 174 L186 178 Z"
              fill="#D4B187"
              stroke="#6B472E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M186 134 L164 144 L164 174 L186 178 Z"
              fill="#7D5C48"
              stroke="#6B472E"
              strokeWidth="1.6"
            />
            <path d="M171 119 L179 114 L179 177 L171 175 Z" fill="#5C3E2C" />

            {/* Coffered Portico Underside Ceiling */}
            <path
              d="M94 64 L186 64 L164 78 L116 78 Z"
              fill="#B98F68"
              stroke="#6B472E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <line x1="124" y1="64" x2="128" y2="78" stroke="#6B472E" strokeWidth="1.2" opacity="0.45" />
            <line x1="140" y1="64" x2="140" y2="78" stroke="#6B472E" strokeWidth="1.2" opacity="0.45" />
            <line x1="156" y1="64" x2="152" y2="78" stroke="#6B472E" strokeWidth="1.2" opacity="0.45" />

            {/* Inner Recessed Columns */}
            <rect x="125" y="78" width="6.5" height="96" rx="2" fill="#E6CCA9" stroke="#6B472E" strokeWidth="1.5" />
            <rect x="148.5" y="78" width="6.5" height="96" rx="2" fill="#E6CCA9" stroke="#6B472E" strokeWidth="1.5" />

            {/* Front Tall Sandstone Columns */}
            <rect x="108" y="68" width="10.5" height="109" rx="3.5" fill="#FCECD4" stroke="#6B472E" strokeWidth="1.9" />
            <rect x="110.5" y="71" width="2.8" height="103" rx="1.4" fill="#FFFFFF" opacity="0.68" />
            <rect x="161.5" y="68" width="10.5" height="109" rx="3.5" fill="#F5DFBF" stroke="#6B472E" strokeWidth="1.9" />
            <rect x="164" y="71" width="2.8" height="103" rx="1.4" fill="#FFFFFF" opacity="0.58" />
          </g>

          {/* Outer Round Sandstone Drum Shell */}
          <path
            d="M24 54 C24 36 256 36 256 54 L256 68 L186 68 L186 64 L94 64 L94 68 L24 68 Z"
            fill={`url(#${ids.drumCrown})`}
            stroke="#6B472E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <ellipse
            cx="140"
            cy="49"
            rx="116"
            ry="14"
            fill="#FFF0D8"
            stroke="#6B472E"
            strokeWidth="2.1"
          />
          {/* Top-Center Hollow Roof Ring Cavity */}
          <ellipse
            cx="140"
            cy="49"
            rx="64"
            ry="7.5"
            fill={`url(#${ids.sky})`}
            stroke="#6B472E"
            strokeWidth="1.8"
          />
          <path
            d="M78 49 C92 43 188 43 202 49 C185 46 95 46 78 49 Z"
            fill="#CDA77A"
          />

          {/* Left Curved Wing Wall */}
          <path
            d="M24 62 L94 62 L94 178 C64 177 38 174 24 168 Z"
            fill={`url(#${ids.drumLeft})`}
            stroke="#6B472E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M24 128 C48 134 72 135 94 135 L94 178 C64 177 38 174 24 168 Z"
            fill={`url(#${ids.plinthLeft})`}
            stroke="#6B472E"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Right Curved Wing Wall */}
          <path
            d="M186 62 L256 62 L256 168 C242 174 216 177 186 178 Z"
            fill={`url(#${ids.drumRight})`}
            stroke="#6B472E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M186 135 C208 135 232 134 256 128 L256 168 C242 174 216 177 186 178 Z"
            fill={`url(#${ids.plinthRight})`}
            stroke="#6B472E"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Left Wing Foreshortened Glass Slits */}
          <g stroke="#6B472E" strokeWidth="1.6">
            <rect x="34" y="75" width="5.5" height="84" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="45" y="75" width="7" height="86" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="58" y="75" width="9" height="88" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="73" y="75" width="11" height="32" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="73" y="114" width="11" height="51" rx="1.8" fill={`url(#${ids.glass})`} />
          </g>
          <g stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.65">
            <line x1="60" y1="84" x2="65" y2="79" />
            <line x1="75" y1="84" x2="81" y2="79" />
            <line x1="75" y1="124" x2="81" y2="119" />
          </g>

          {/* Right Wing Foreshortened Glass Slits */}
          <g stroke="#6B472E" strokeWidth="1.6">
            <rect x="196" y="75" width="11" height="32" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="196" y="114" width="11" height="51" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="213" y="75" width="9" height="88" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="228" y="75" width="7" height="86" rx="1.8" fill={`url(#${ids.glass})`} />
            <rect x="240.5" y="75" width="5.5" height="84" rx="1.8" fill={`url(#${ids.glass})`} />
          </g>
          <g stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity="0.65">
            <line x1="198" y1="84" x2="204" y2="79" />
            <line x1="215" y1="84" x2="220" y2="79" />
          </g>
        </svg>
      </div>
    </div>
  );
}
