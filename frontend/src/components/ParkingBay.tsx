"use client";

import { useRef, MouseEvent } from "react";
import { ParkingSlotData } from "@/types/parking";
import { COURTYARD_TOPOLOGY, VEHICLE_STYLES } from "@/lib/courtyardTopology";

interface ParkingBayProps {
  slot: ParkingSlotData;
  isFitMode: boolean;
  matchesFilter: boolean;
  isSaved?: boolean;
  onToggleSave: (slotId: number) => void;
}

export function VerticalCarGraphic({
  styleIdx,
  isFitMode,
}: {
  styleIdx: number;
  isFitMode: boolean;
}) {
  const car = VEHICLE_STYLES[styleIdx % VEHICLE_STYLES.length];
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
  const { id, occupied } = slot;
  const lastTapRef = useRef<number>(0);

  const topology = COURTYARD_TOPOLOGY[id];
  const code = topology?.code || `P${String(id).padStart(2, "0")}`;
  const styleIdx = topology?.styleIdx ?? (id % VEHICLE_STYLES.length);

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

  if (occupied) {
    const badgeText = isSaved
      ? (isFitMode ? code : `${code} · SPOT`)
      : (isFitMode ? code : `${code} · BUSY`);
    const badgeColorClass = isSaved ? "bg-[#1d4ed8] text-white" : "bg-[#dc2626] text-white";
    const badgeClass = isFitMode
      ? `w-full text-center py-0.5 rounded-xs ${badgeColorClass} font-mono text-[9px] sm:text-[10px] font-black leading-tight tracking-tight shadow-xs`
      : `w-full text-center py-0.5 px-1 rounded-xs ${badgeColorClass} font-mono text-[10.5px] sm:text-[11px] font-black leading-tight tracking-tight shadow-xs truncate`;

    return (
      <button
        type="button"
        onClick={handleActivate}
        aria-pressed={isSaved}
        aria-label={`${code} ${isSaved ? "Your Spot" : "Occupied"} · Double tap to ${isSaved ? "unmark" : "mark"}`}
        className={`h-full w-full rounded-md ${cvStyleClass} ${dimClass} p-0.5 flex flex-col items-center justify-between transition-all duration-150 cursor-pointer overflow-hidden active:scale-95 relative`}
      >
        <span className={badgeClass}>{badgeText}</span>
        {!isFitMode && (
          <span
            aria-hidden="true"
            className="w-[72%] h-[2px] rounded-full bg-slate-700/25 mt-1 shrink-0"
          />
        )}
        <div className="flex-1 w-full flex items-center justify-center">
          <VerticalCarGraphic styleIdx={styleIdx} isFitMode={isFitMode} />
        </div>
        {isSaved && !isFitMode && (
          <span className="mb-0.5 rounded-full bg-[#1d4ed8] px-1.5 py-[1px] text-[8px] font-black uppercase tracking-wider text-white shadow-xs">
            Your Car
          </span>
        )}
      </button>
    );
  }

  // Not occupied (or occupied detection pending)
  const badgeText = isSaved
    ? (isFitMode ? code : `${code} · SPOT`)
    : (isFitMode ? code : `${code} · FREE`);
  const badgeColorClass = isSaved ? "bg-[#1d4ed8] text-white" : "bg-[#16a34a] text-white";
  const badgeClass = isFitMode
    ? `w-full text-center py-0.5 rounded-xs ${badgeColorClass} font-mono text-[9px] sm:text-[10px] font-black leading-tight tracking-tight shadow-xs`
    : `w-full text-center py-0.5 px-1 rounded-xs ${badgeColorClass} font-mono text-[10.5px] sm:text-[11px] font-black leading-tight tracking-tight shadow-xs truncate`;

  return (
    <button
      type="button"
      onClick={handleActivate}
      aria-pressed={isSaved}
      aria-label={`${code} ${isSaved ? "Your Spot" : "Available"} · Double tap to ${isSaved ? "unmark" : "mark"}`}
      className={`h-full w-full rounded-md ${cvStyleClass} ${dimClass} p-0.5 flex flex-col items-center justify-between transition-all duration-150 cursor-pointer overflow-hidden active:scale-95 relative`}
    >
      <span className={badgeClass}>{badgeText}</span>
      {!isFitMode && (
        <span
          aria-hidden="true"
          className="w-[72%] h-[2px] rounded-full bg-slate-700/20 mt-1 shrink-0"
        />
      )}
      <div className="flex-1 w-full flex items-center justify-center">
        {isSaved ? (
          <span
            className={`font-sans font-black uppercase text-[#1d4ed8] tracking-tight whitespace-nowrap leading-none -rotate-90 ${
              isFitMode ? "text-[8.5px] sm:text-[9.5px]" : "text-[11px] sm:text-[12px]"
            }`}
          >
            MY SPOT
          </span>
        ) : (
          <span
            className={`font-sans font-black uppercase tracking-tight text-emerald-950 whitespace-nowrap leading-none -rotate-90 ${
              isFitMode ? "text-[9.5px] sm:text-[10.5px]" : "text-[11.5px] sm:text-[12.5px]"
            }`}
          >
            FREE
          </span>
        )}
      </div>
    </button>
  );
}
