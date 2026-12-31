"use client";

import { useRef, MouseEvent } from "react";
import { ParkingSlotData } from "@/types/parking";
import {
  COURTYARD_TOPOLOGY,
  VehicleStyle,
  resolveVehicleStyle,
} from "@/lib/courtyardTopology";

interface ParkingBayProps {
  slot: ParkingSlotData;
  isFitMode: boolean;
  matchesFilter: boolean;
  isSaved?: boolean;
  onToggleSave: (slotId: number) => void;
}

export function VerticalCarGraphic({
  car,
  isFitMode,
}: {
  car: VehicleStyle;
  isFitMode: boolean;
}) {
  const sizeClass = isFitMode ? "w-[15px] h-[30px]" : "w-[32px] h-[62px] sm:w-[34px] sm:h-[66px]";

  return (
    <svg
      className={`${sizeClass} drop-shadow-sm shrink-0 pointer-events-none select-none`}
      viewBox="0 0 44 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="5" y="4" width="34" height="74" rx="9" fill="#0F172A" fillOpacity="0.32" />
      <rect x="2" y="25" width="4" height="7" rx="2" fill={car.roof} />
      <rect x="38" y="25" width="4" height="7" rx="2" fill={car.roof} />
      <rect x="6" y="3" width="32" height="74" rx="9" fill={car.body} stroke={car.stroke} strokeWidth="1.6" />
      <path d="M10 22C10 18.5 14 16 22 16C30 16 34 18.5 34 22L32 30H12L10 22Z" fill="#0F172A" />
      <rect x="11" y="31" width="22" height="23" rx="4" fill={car.roof} stroke={car.stroke} strokeWidth="0.9" />
      <path d="M12 55H32L33.5 62C33.5 64.5 29 66 22 66C15 66 10.5 64.5 10.5 62L12 55Z" fill="#0F172A" />
      <rect x="9" y="4.5" width="6" height="2.2" rx="1" fill="#FEF08A" />
      <rect x="29" y="4.5" width="6" height="2.2" rx="1" fill="#FEF08A" />
      <rect x="9" y="73.5" width="6" height="2" rx="1" fill="#EF4444" />
      <rect x="29" y="73.5" width="6" height="2" rx="1" fill="#EF4444" />
    </svg>
  );
}

export default function ParkingBay({
  slot,
  isFitMode,
  matchesFilter,
  isSaved = false,
  onToggleSave,
}: ParkingBayProps) {
  const { id, occupied, car_color } = slot;
  const lastTapRef = useRef<number>(0);

  const topology = COURTYARD_TOPOLOGY[id];
  const code = topology?.code || `P${String(id).padStart(2, "0")}`;
  const carStyle = resolveVehicleStyle(car_color, topology?.styleIdx ?? id);

  // Supports reliable double-tap on both touchscreens and desktop mice, plus keyboard activation
  const handleActivate = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0) {
      onToggleSave(id);
      return;
    }
    const now = Date.now();
    if (now - lastTapRef.current < 350) {
      lastTapRef.current = 0;
      onToggleSave(id);
    } else {
      lastTapRef.current = now;
    }
  };

  const dimClass = matchesFilter ? "opacity-100 scale-100" : "opacity-25 scale-[0.96]";
  const cvStyleClass = isSaved
    ? "cv-bay-saved"
    : occupied
      ? "cv-bay-occupied"
      : "cv-bay-available";

  const badgeColorClass = isSaved
    ? "bg-[#1d4ed8] text-white"
    : occupied
      ? "bg-[#dc2626] text-white"
      : "bg-[#16a34a] text-white";

  const stateLabel = isSaved
    ? "Your Spot"
    : occupied
      ? car_color
        ? `Occupied (${carStyle.label})`
        : "Occupied"
      : "Available";

  return (
    <button
      type="button"
      onClick={handleActivate}
      aria-pressed={isSaved}
      aria-label={`${code} ${stateLabel} · Double tap to ${isSaved ? "unmark" : "mark"}`}
      className={`h-full w-full rounded-md ${cvStyleClass} ${dimClass} p-0.5 flex flex-col items-center justify-between transition-all duration-150 cursor-pointer overflow-hidden active:scale-95 relative`}
    >
      {/* Top wheel-stop or saved-car tag */}
      {occupied && isSaved && !isFitMode ? (
        <span className="mt-0.5 rounded-full bg-[#1d4ed8] px-1.5 py-[1px] text-[7.5px] font-black uppercase tracking-wider text-white shadow-xs shrink-0">
          Your Car
        </span>
      ) : (
        !isFitMode && (
          <span
            aria-hidden="true"
            className={`w-[72%] h-[2px] rounded-full mt-1 shrink-0 ${
              occupied ? "bg-slate-700/25" : "bg-slate-700/20"
            }`}
          />
        )
      )}

      {/* Center slot content */}
      <div className="flex-1 w-full min-h-0 flex items-center justify-center">
        {occupied ? (
          <VerticalCarGraphic car={carStyle} isFitMode={isFitMode} />
        ) : (
          <span
            className={`font-sans font-black uppercase tracking-tight whitespace-nowrap leading-none [writing-mode:vertical-rl] rotate-180 ${
              isSaved ? "text-[#1d4ed8]" : "text-emerald-950"
            } ${
              isFitMode
                ? "text-[8px] sm:text-[9px]"
                : "text-[11px] sm:text-[12px]"
            }`}
          >
            {isSaved ? "MY SPOT" : "FREE"}
          </span>
        )}
      </div>

      {/* Horizontal parking number anchored at the bottom of the slot */}
      <span
        className={`w-full shrink-0 text-center rounded-xs ${badgeColorClass} font-mono font-black leading-tight tracking-tighter sm:tracking-tight shadow-xs whitespace-nowrap ${
          isFitMode
            ? "py-[2px] text-[8px] sm:text-[9.5px]"
            : "py-0.5 px-1 text-[10.5px] sm:text-[11px]"
        }`}
      >
        {code}
      </span>
    </button>
  );
}
