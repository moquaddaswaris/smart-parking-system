"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ParkingSlotData, SlotFilterStatus } from "@/types/parking";
import ParkingBay from "./ParkingBay";
import { Maximize2, MoveHorizontal, Ban, Bike, MousePointerClick } from "lucide-react";

interface CourtyardMapProps {
  slots: ParkingSlotData[];
  savedSlotId?: number | null;
  onToggleSaveSlot: (slotId: number) => void;
  statusFilter: SlotFilterStatus;
}

export default function CourtyardMap({
  slots,
  savedSlotId,
  onToggleSaveSlot,
  statusFilter,
}: CourtyardMapProps) {
  const [horizontalMode, setHorizontalMode] = useState<"detail" | "fit">("fit");
  const [viewportThumbStyle, setViewportThumbStyle] = useState<{ left: string; width: string }>({
    left: "0%",
    width: "44%",
  });

  const scrollViewportRef = useRef<HTMLDivElement>(null);

  // Group slots according to physical courtyard layout
  const zone1Slots = [1, 2, 3, 4, 5, 6, 7].map(
    (id) => slots.find((s) => s.id === id) || { id, occupied: false }
  );

  const zone2BottomRow = [8, 9, 10, 11, 12, 13].map(
    (id) => slots.find((s) => s.id === id) || { id, occupied: false }
  );

  const zone2TopRow = [19, 18, 17, 16, 15, 14].map(
    (id) => slots.find((s) => s.id === id) || { id, occupied: false }
  );

  const zone1Free = zone1Slots.filter((s) => !s.occupied).length;
  const zone2Free = [...zone2BottomRow, ...zone2TopRow].filter((s) => !s.occupied).length;

  const matchesFilter = useCallback(
    (slot: ParkingSlotData) => {
      if (statusFilter === "available") return !slot.occupied;
      if (statusFilter === "occupied") return slot.occupied;
      return true;
    },
    [statusFilter]
  );

  // Updates mini-map thumb position as user scrolls horizontally
  const updateMiniMapViewport = useCallback(() => {
    const viewport = scrollViewportRef.current;
    if (!viewport) return;

    const scrollW = viewport.scrollWidth;
    const clientW = viewport.clientWidth;
    if (scrollW <= clientW) {
      setViewportThumbStyle({ left: "0%", width: "100%" });
      return;
    }

    const widthPct = Math.max(18, (clientW / scrollW) * 100);
    const maxLeftPct = 100 - widthPct;
    const scrollRatio = viewport.scrollLeft / (scrollW - clientW);
    const leftPct = Math.min(maxLeftPct, Math.max(0, scrollRatio * maxLeftPct));

    setViewportThumbStyle({
      width: `${widthPct.toFixed(1)}%`,
      left: `${leftPct.toFixed(1)}%`,
    });
  }, []);

  useEffect(() => {
    updateMiniMapViewport();
  }, [horizontalMode, updateMiniMapViewport]);

  const scrollToSection = (target: "zone1" | "gap" | "zone2") => {
    const viewport = scrollViewportRef.current;
    if (!viewport) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) return;

    if (target === "zone1") {
      viewport.scrollTo({ left: 0, behavior: "smooth" });
    } else if (target === "gap") {
      viewport.scrollTo({ left: Math.round(maxScroll * 0.52), behavior: "smooth" });
    } else if (target === "zone2") {
      viewport.scrollTo({ left: maxScroll, behavior: "smooth" });
    }
  };

  const isFit = horizontalMode === "fit";

  return (
    <section
      id="courtyard-map"
      aria-label="Continuous Horizontal 19-Slot Courtyard Map"
      className="rounded-2xl bg-white p-2 sm:p-3 border-2 border-slate-200/90 shadow-xs space-y-2 text-slate-900"
    >
      {/* View Mode Toggle Header */}
      <div className="flex items-center justify-between gap-2 pb-0.5">
        <span className="text-xs font-black uppercase tracking-wider text-slate-800">
          Parking Lot Map
        </span>

        <div className="bg-slate-100 p-0.5 rounded-xl flex items-center gap-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setHorizontalMode("detail")}
            className={`touch-target py-1 px-2.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${!isFit
              ? "bg-white text-slate-900 shadow-xs border border-slate-200/80 font-black"
              : "text-slate-600 hover:text-slate-900 font-bold"
              }`}
          >
            <MoveHorizontal className="h-3.5 w-3.5 text-sky-600" />
            <span>Detail Pan</span>
          </button>

          <button
            type="button"
            onClick={() => setHorizontalMode("fit")}
            className={`touch-target py-1 px-2.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${isFit
              ? "bg-white text-slate-900 shadow-xs border border-slate-200/80 font-black"
              : "text-slate-600 hover:text-slate-900 font-bold"
              }`}
          >
            <Maximize2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>Fit Strip</span>
          </button>
        </div>
      </div>

      {/* HORIZONTAL MINI-MAP & ZONE NAVIGATOR BAR (In Detail Pan Mode) */}
      {!isFit && (
        <div className="bg-slate-50 rounded-xl p-1.5 border border-slate-200 space-y-1.5 animate-in fade-in">
          {/* Interactive Zone Jump Pills */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToSection("zone1")}
              className="flex-[7] py-1 px-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-[9.5px] font-extrabold tracking-tight transition-colors truncate cursor-pointer"
            >
              Zone 1: P01–P07 ({zone1Free} Free)
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("gap")}
              className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-[9px] font-black uppercase tracking-tight shrink-0 cursor-pointer flex items-center gap-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
              No Parking Zone
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("zone2")}
              className="flex-[6] py-1 px-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-800 text-[9.5px] font-extrabold tracking-tight transition-colors truncate cursor-pointer"
            >
              Zone 2: P08–P19 ({zone2Free} Free)
            </button>
          </div>

          {/* Live Scroll Viewport Position Track */}
          <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
            <div className="absolute inset-y-0 left-0 w-[50%] bg-emerald-500/25" />
            <div className="absolute inset-y-0 left-[50%] w-[7%] bg-amber-400/50" />
            <div className="absolute inset-y-0 right-0 w-[43%] bg-sky-500/25" />
            <div
              className="absolute top-0 bottom-0 bg-[#1d4ed8] rounded-full shadow-xs transition-all duration-75"
              style={{
                left: viewportThumbStyle.left,
                width: viewportThumbStyle.width,
              }}
            />
          </div>
        </div>
      )}

      {/* HORIZONTAL COURTYARD SCROLL / FIT VIEWPORT */}
      <div
        ref={scrollViewportRef}
        onScroll={updateMiniMapViewport}
        className={`w-full rounded-xl border-2 border-slate-500/80 courtyard-concrete-surface shadow-inner ${isFit ? "overflow-x-hidden" : "overflow-x-auto smooth-pan-scroll no-scrollbar"
          }`}
      >
        {/* CONTINUOUS HORIZONTAL LOT CANVAS: Zone 1 [7 cols] + Gap [1 col] + Zone 2 [6 cols] */}
        <div
          className={`flex flex-col justify-between transition-all duration-200 select-none ${isFit ? "w-full p-1.5" : "w-[920px] p-2.5"
            }`}
        >
          {/* MAIN UNIFIED HORIZONTAL ALIGNMENT ROW */}
          <div
            className={`flex items-stretch ${isFit ? "gap-1 h-[196px]" : "gap-1.5 h-[280px]"
              }`}
          >
            {/* ========================================================= */}
            {/* LEFT SECTION: ZONE 1 (P01 to P07 Horizontally)            */}
            {/* ========================================================= */}
            <div className="flex-[7] min-w-0 flex flex-col justify-between">
              {/* Dark Green Hedge / Garden Island Strip above P01–P07 */}
              <div
                className={`rounded-t-xl rounded-b-md hedge-island-surface border-2 border-[#142c16] shadow-inner flex flex-col items-center justify-center px-1.5 relative overflow-hidden ${isFit ? "h-[76px]" : "h-[88px]"
                  }`}
              >
                <span
                  className={`font-black tracking-widest uppercase text-emerald-100 bg-black/40 px-2 py-0.5 rounded-full border border-emerald-400/30 ${isFit ? "text-[7px]" : "text-[10px]"
                    }`}
                >
                  HEDGE / GARDEN ISLAND
                </span>
                {!isFit && (
                  <span className="text-[8.5px] font-bold text-emerald-200/90 mt-1">
                    Zone 1 (P01–P07)
                  </span>
                )}
              </div>

              {/* 7 Horizontal Bays: P01 to P07 */}
              <div
                className={`grid grid-cols-7 mt-auto ${isFit ? "gap-[2px] h-[112px]" : "gap-1 h-[178px]"
                  }`}
              >
                {zone1Slots.map((slot) => (
                  <ParkingBay
                    key={`bay-${slot.id}`}
                    slot={slot}
                    isFitMode={isFit}
                    matchesFilter={matchesFilter(slot)}
                    isSaved={savedSlotId === slot.id}
                    onToggleSave={onToggleSaveSlot}
                  />
                ))}
              </div>
            </div>

            {/* ========================================================= */}
            {/* CENTER DIVIDER: NO PARKING ZONE                           */}
            {/* Exactly the 1-car gap layout with No Parking text & logo */}
            {/* ========================================================= */}
            <div
              className="flex-[1] min-w-0 rounded-xl border-x-2 border-dashed border-slate-600/80 bg-slate-300/50 flex flex-col items-center justify-between py-1 px-0.5 relative"
              aria-label="No Parking Zone between Zone 1 and Zone 2"
            >
              {/* Top Cycle / Bicycle Landmark */}
              <div
                className="flex flex-col items-center bg-slate-800 text-slate-100 p-0.5 rounded border border-slate-600 shadow-2xs"
                title="Cycle & 2-Wheeler Stand"
              >
                <Bike className="w-3 h-3 text-sky-300" />
                {!isFit && (
                  <span className="text-[6px] font-black uppercase text-sky-200 mt-0.5 leading-none">
                    CYCLE
                  </span>
                )}
              </div>

              {/* Combined Vertical NO PARKING ZONE Label with No Parking Logo */}
              <div className="my-auto flex flex-col items-center justify-center">
                <div
                  className={`bg-slate-900/95 text-amber-300 border border-amber-400/50 rounded px-0.5 py-1.5 flex flex-col items-center gap-1 shadow-xs`}
                >
                  <Ban className={`text-amber-400 shrink-0 ${isFit ? "w-2.5 h-2.5" : "w-3 h-3"}`} />
                  <span
                    className={`font-black uppercase tracking-widest whitespace-nowrap [writing-mode:vertical-rl] rotate-180 ${isFit ? "text-[5.5px]" : "text-[8px]"
                      }`}
                  >
                    NO PARKING ZONE
                  </span>
                </div>
              </div>

              {/* Bottom Badge */}
              {!isFit && (
                <div className="text-[7px] font-mono font-bold text-slate-700 bg-white/80 px-1 py-0.5 rounded border border-slate-400">
                  NO PKG
                </div>
              )}
            </div>

            {/* ========================================================= */}
            {/* RIGHT SECTION: ZONE 2 (12 Bays: 6 Up and 6 Down)          */}
            {/* ========================================================= */}
            <div className="flex-[6] min-w-0 flex flex-col justify-between">
              {/* Courtyard Plaza / Steps Landmark Header above P19–P14 */}
              <div
                className={`relative rounded-t-lg bg-slate-200 border border-slate-500/80 flex items-center justify-center px-1 shadow-xs overflow-hidden ${isFit ? "h-[18px]" : "h-[26px]"
                  }`}
              >
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 200 24"
                  preserveAspectRatio="none"
                >
                  {/* Upper step band curving slightly downward in the middle */}
                  <path
                    d="M 0 0 L 200 0 L 200 4 Q 100 13 0 4 Z"
                    fill="#94a3b8"
                    fillOpacity="0.6"
                  />
                  <path
                    d="M 0 4 Q 100 13 200 4"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2.2"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* Lower straight horizontal step line */}
                  <line
                    x1="0"
                    y1="18"
                    x2="200"
                    y2="18"
                    stroke="#64748b"
                    strokeWidth="2.2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                <span
                  className={`relative z-10 font-black uppercase text-slate-900 bg-white/95 px-1.5 py-0.2 rounded ${isFit ? "text-[6.5px]" : "text-[8.5px] tracking-widest"
                    }`}
                >
                  {isFit ? "RG PLAZA" : "RG PLAZA · STEPS"}
                </span>
              </div>

              {/* 2x6 Parallel Grid */}
              <div className="flex-1 flex flex-col justify-between mt-1">
                {/* Top/Back Row: P19, P18, P17, P16, P15, P14 */}
                <div
                  className={`grid grid-cols-6 ${isFit ? "gap-[2px] h-[85px]" : "gap-1 h-[120px]"
                    }`}
                >
                  {zone2TopRow.map((slot) => (
                    <ParkingBay
                      key={`bay-${slot.id}`}
                      slot={slot}
                      isFitMode={isFit}
                      matchesFilter={matchesFilter(slot)}
                      isSaved={savedSlotId === slot.id}
                      onToggleSave={onToggleSaveSlot}
                    />
                  ))}
                </div>

                {/* Shared Center Divider Line */}
                <div className="h-[4px] my-0.5 rounded-full bg-slate-700 flex items-center">
                  <div className="w-full border-t border-dashed border-amber-300/80" />
                </div>

                {/* Bottom/Front Row: P08, P09, P10, P11, P12, P13 */}
                <div
                  className={`grid grid-cols-6 ${isFit ? "gap-[2px] h-[85px]" : "gap-1 h-[120px]"
                    }`}
                >
                  {zone2BottomRow.map((slot) => (
                    <ParkingBay
                      key={`bay-${slot.id}`}
                      slot={slot}
                      isFitMode={isFit}
                      matchesFilter={matchesFilter(slot)}
                      isSaved={savedSlotId === slot.id}
                      onToggleSave={onToggleSaveSlot}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* COURTYARD DRIVE AISLE FOR PARKING & EXITING */}
          <div
            aria-label="Courtyard Parking and Exit Drive Aisle"
            className={`relative mt-1.5 rounded-b-lg rounded-t-xs bg-slate-600/85 border-t-2 border-dashed border-slate-200/80 flex flex-col justify-between overflow-hidden ${isFit ? "h-12 sm:h-13 px-1 pt-1 pb-2" : "h-[60px] px-1.5 pt-1.5 pb-2.5"
              }`}
          >
            {/* Zone markers as clean label text on the upper side (no pill bg/padding) */}
            <div className={`relative z-10 flex items-center ${isFit ? "gap-1" : "gap-1.5"}`}>
              <div className="flex-[7] min-w-0 flex items-center justify-center">
                <span
                  className={`whitespace-nowrap text-white font-black uppercase tracking-wider drop-shadow-xs ${isFit ? "text-[8.5px] sm:text-[10px]" : "text-[11px]"
                    }`}
                >
                  Zone 1 (P01–P07)
                </span>
              </div>

              <div className="flex-[1] min-w-0" />

              <div className="flex-[6] min-w-0 flex items-center justify-center">
                <span
                  className={`whitespace-nowrap text-white font-black uppercase tracking-wider drop-shadow-xs ${isFit ? "text-[8.5px] sm:text-[10px]" : "text-[11px]"
                    }`}
                >
                  Zone 2 (P08–P19)
                </span>
              </div>
            </div>

            {/* Subtle long white guide strips along the drive aisle */}
            <div
              aria-hidden="true"
              className="pointer-events-none mx-1 h-[2.5px]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.78) 0px, rgba(255, 255, 255, 0.78) 24px, transparent 24px, transparent 42px)",
              }}
            />
          </div>
        </div>
      </div>

        {/* Centered Legend Footer */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-1.5 text-xs font-bold text-slate-700 px-1 pt-2 border-t border-slate-100">
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[3px] cv-bay-available inline-block" />
            <span className="text-emerald-800 font-extrabold">Available</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[3px] cv-bay-occupied inline-block" />
            <span className="text-red-700 font-extrabold">Occupied</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[3px] cv-bay-saved inline-block" />
            <span className="text-[#1d4ed8] font-extrabold">Your Spot</span>
          </span>
        </div>

        {/* Double-Tap Instruction Attached Below Legends */}
          <div className="flex items-center justify-center gap-2 rounded-xl bg-slate-50/90 border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700">
            <MousePointerClick className="h-4 w-4 text-[#6b442b] shrink-0" />
            <span>Double tap to mark where you parked</span>
          </div>
        </section>
        );
}
