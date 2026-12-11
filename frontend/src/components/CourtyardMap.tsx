"use client";

import { useState, useRef, useEffect, useCallback, PointerEvent as ReactPointerEvent, MouseEvent as ReactMouseEvent } from "react";
import { ParkingSlotData, SlotFilterStatus } from "@/types/parking";
import ParkingBay from "./ParkingBay";
import {
  Maximize2,
  MoveHorizontal,
  Ban,
  Bike,
  MousePointerClick,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";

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
  const [viewportMetrics, setViewportMetrics] = useState<{
    leftPct: number;
    widthPct: number;
    canScrollLeft: boolean;
    canScrollRight: boolean;
    activeRegion: "zone1" | "gap" | "zone2";
  }>({
    leftPct: 0,
    widthPct: 60,
    canScrollLeft: false,
    canScrollRight: true,
    activeRegion: "zone1",
  });
  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);

  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const miniMapTrackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startScrollLeft: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const miniScrubRef = useRef(false);
  const suppressClickRef = useRef(false);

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

  // Updates mini-map viewport lens, edge scroll arrows, and active zone indicator
  const updateMiniMapViewport = useCallback(() => {
    const viewport = scrollViewportRef.current;
    if (!viewport) return;

    const scrollW = viewport.scrollWidth;
    const clientW = viewport.clientWidth;
    if (scrollW <= clientW + 1) {
      setViewportMetrics({
        leftPct: 0,
        widthPct: 100,
        canScrollLeft: false,
        canScrollRight: false,
        activeRegion: "zone1",
      });
      return;
    }

    const widthPct = Math.max(16, (clientW / scrollW) * 100);
    const maxScroll = scrollW - clientW;
    const scrollRatio = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
    const maxLeftPct = 100 - widthPct;
    const leftPct = Math.min(maxLeftPct, Math.max(0, scrollRatio * maxLeftPct));

    // Determine which physical section is centered in the viewport
    const centerRatio = (viewport.scrollLeft + clientW / 2) / scrollW;
    const activeRegion: "zone1" | "gap" | "zone2" =
      centerRatio < 0.46 ? "zone1" : centerRatio > 0.58 ? "zone2" : "gap";

    setViewportMetrics({
      widthPct: Number(widthPct.toFixed(1)),
      leftPct: Number(leftPct.toFixed(1)),
      canScrollLeft: viewport.scrollLeft > 4,
      canScrollRight: viewport.scrollLeft < maxScroll - 4,
      activeRegion,
    });
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(updateMiniMapViewport);
    const viewport = scrollViewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") {
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new ResizeObserver(() => {
      updateMiniMapViewport();
    });
    observer.observe(viewport);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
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

  const panByStep = (direction: -1 | 1) => {
    const viewport = scrollViewportRef.current;
    if (!viewport) return;
    const step = Math.round(viewport.clientWidth * 0.42) * direction;
    viewport.scrollBy({ left: step, behavior: "smooth" });
  };

  const scrollToSlot = (slotId: number) => {
    const viewport = scrollViewportRef.current;
    if (!viewport) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) return;

    if (slotId >= 1 && slotId <= 7) {
      const ratio = Math.max(0, (slotId - 1) / 13);
      viewport.scrollTo({
        left: Math.min(maxScroll, Math.max(0, ratio * viewport.scrollWidth - viewport.clientWidth * 0.35)),
        behavior: "smooth",
      });
    } else {
      viewport.scrollTo({ left: maxScroll, behavior: "smooth" });
    }
  };

  // Click/scrub on the interactive mini-map radar to jump immediately
  const panFromMiniMapClientX = (clientX: number, smooth: boolean) => {
    const track = miniMapTrackRef.current;
    const viewport = scrollViewportRef.current;
    if (!track || !viewport) return;

    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) return;

    const rect = track.getBoundingClientRect();
    const clickRatio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const desiredCenterX = clickRatio * viewport.scrollWidth;
    const targetLeft = Math.min(maxScroll, Math.max(0, desiredCenterX - viewport.clientWidth / 2));

    viewport.scrollTo({ left: targetLeft, behavior: smooth ? "smooth" : "auto" });
  };

  const handleMiniMapPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    miniScrubRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    panFromMiniMapClientX(e.clientX, true);
  };

  const handleMiniMapPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!miniScrubRef.current) return;
    panFromMiniMapClientX(e.clientX, false);
  };

  const handleMiniMapPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!miniScrubRef.current) return;
    miniScrubRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Mouse click-and-drag panning on the zoomed Detail Pan canvas (preserves tap & double-tap on bays)
  const handleCanvasPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isFit || e.pointerType !== "mouse" || e.button !== 0) return;
    const viewport = scrollViewportRef.current;
    if (!viewport || viewport.scrollWidth <= viewport.clientWidth) return;

    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScrollLeft: viewport.scrollLeft,
    };
  };

  const handleCanvasPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active) return;

    const deltaX = e.clientX - state.startX;
    if (!state.moved && Math.abs(deltaX) > 6) {
      state.moved = true;
      setIsDraggingCanvas(true);
    }

    if (state.moved && scrollViewportRef.current) {
      scrollViewportRef.current.scrollLeft = state.startScrollLeft - deltaX;
    }
  };

  const finishCanvasDrag = () => {
    if (!dragStateRef.current.active) return;
    if (dragStateRef.current.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 80);
    }
    dragStateRef.current.active = false;
    dragStateRef.current.moved = false;
    setIsDraggingCanvas(false);
  };

  const handleCanvasClickCapture = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.stopPropagation();
      e.preventDefault();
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

      {/* INTERACTIVE ARCHITECTURAL MINI-MAP & ZONE NAVIGATOR BAR (Detail Pan Mode) */}
      {!isFit && (
        <div className="bg-slate-50 rounded-xl p-2 border border-slate-200 space-y-2">
          {/* Interactive Zone Jump & Step Pan Row */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => panByStep(-1)}
              disabled={!viewportMetrics.canScrollLeft}
              aria-label="Pan courtyard map left"
              className="h-7 w-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed shrink-0 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("zone1")}
              className={`flex-1 py-1 px-2 rounded-lg border text-[10px] font-extrabold tracking-tight transition-all truncate cursor-pointer flex items-center justify-center gap-1 ${viewportMetrics.activeRegion === "zone1"
                ? "bg-emerald-600 text-white border-emerald-700 shadow-xs"
                : "bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-800"
                }`}
            >
              <span className="truncate">Z1: P01–P07</span>
              <span className={`px-1 rounded text-[9px] font-black ${viewportMetrics.activeRegion === "zone1" ? "bg-white/20 text-white" : "bg-emerald-200/70 text-emerald-900"}`}>
                {zone1Free} Free
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("gap")}
              className={`px-2 py-1 rounded-lg border text-[9.5px] font-black uppercase tracking-tight shrink-0 cursor-pointer flex items-center gap-1 transition-all ${viewportMetrics.activeRegion === "gap"
                ? "bg-amber-500 text-white border-amber-600 shadow-xs"
                : "bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900"
                }`}
            >
              <Ban className="w-2.5 h-2.5 shrink-0" />
              <span>NP</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("zone2")}
              className={`flex-1 py-1 px-2 rounded-lg border text-[10px] font-extrabold tracking-tight transition-all truncate cursor-pointer flex items-center justify-center gap-1 ${viewportMetrics.activeRegion === "zone2"
                ? "bg-sky-600 text-white border-sky-700 shadow-xs"
                : "bg-sky-50 hover:bg-sky-100 border-sky-300 text-sky-800"
                }`}
            >
              <span className="truncate">Z2: P08–P19</span>
              <span className={`px-1 rounded text-[9px] font-black ${viewportMetrics.activeRegion === "zone2" ? "bg-white/20 text-white" : "bg-sky-200/70 text-sky-900"}`}>
                {zone2Free} Free
              </span>
            </button>

            {savedSlotId != null && savedSlotId >= 1 && savedSlotId <= 19 && (
              <button
                type="button"
                onClick={() => scrollToSlot(savedSlotId)}
                className="py-1 px-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-[9.5px] font-black tracking-tight shrink-0 cursor-pointer flex items-center gap-1 shadow-xs transition-colors"
                title={`Jump to saved slot P${String(savedSlotId).padStart(2, "0")}`}
              >
                <MapPin className="w-3 h-3 shrink-0" />
                <span>P{String(savedSlotId).padStart(2, "0")}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => panByStep(1)}
              disabled={!viewportMetrics.canScrollRight}
              aria-label="Pan courtyard map right"
              className="h-7 w-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed shrink-0 cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Live Click & Scrub Architectural Mini-Map Radar */}
          <div
            ref={miniMapTrackRef}
            onPointerDown={handleMiniMapPointerDown}
            onPointerMove={handleMiniMapPointerMove}
            onPointerUp={handleMiniMapPointerUp}
            onPointerCancel={handleMiniMapPointerUp}
            role="group"
            aria-label="Interactive mini-map radar — click or drag to pan courtyard view"
            className="relative h-8 bg-slate-200/90 rounded-lg overflow-hidden border border-slate-300 p-1 flex items-stretch gap-1 cursor-pointer touch-none select-none"
          >
            {/* Mini Zone 1: 7 Bays */}
            <div className="flex-[7] grid grid-cols-7 gap-[2px] h-full">
              {zone1Slots.map((slot) => {
                const isMine = savedSlotId === slot.id;
                const cellColor = isMine
                  ? "bg-[#1d4ed8] ring-1 ring-white"
                  : slot.occupied
                    ? "bg-red-500/85"
                    : "bg-emerald-500/90";
                return (
                  <div
                    key={`mini-${slot.id}`}
                    className={`rounded-[2px] ${cellColor}`}
                  />
                );
              })}
            </div>

            {/* Mini No Parking Divider */}
            <div className="flex-[1] rounded-[2px] bg-amber-400/75 border border-amber-600/40" />

            {/* Mini Zone 2: 2x6 Grid */}
            <div className="flex-[6] flex flex-col justify-between gap-[2px] h-full">
              <div className="flex-1 grid grid-cols-6 gap-[2px]">
                {zone2TopRow.map((slot) => {
                  const isMine = savedSlotId === slot.id;
                  const cellColor = isMine
                    ? "bg-[#1d4ed8] ring-1 ring-white"
                    : slot.occupied
                      ? "bg-red-500/85"
                      : "bg-emerald-500/90";
                  return (
                    <div
                      key={`mini-${slot.id}`}
                      className={`rounded-[2px] ${cellColor}`}
                    />
                  );
                })}
              </div>
              <div className="flex-1 grid grid-cols-6 gap-[2px]">
                {zone2BottomRow.map((slot) => {
                  const isMine = savedSlotId === slot.id;
                  const cellColor = isMine
                    ? "bg-[#1d4ed8] ring-1 ring-white"
                    : slot.occupied
                      ? "bg-red-500/85"
                      : "bg-emerald-500/90";
                  return (
                    <div
                      key={`mini-${slot.id}`}
                      className={`rounded-[2px] ${cellColor}`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Active Visible Viewport Lens Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 rounded-md border-2 border-[#1d4ed8] bg-[#1d4ed8]/12 shadow-[0_0_0_1px_rgba(255,255,255,0.6)_inset]"
              style={{
                left: `${viewportMetrics.leftPct}%`,
                width: `${viewportMetrics.widthPct}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* HORIZONTAL COURTYARD SCROLL / FIT VIEWPORT */}
      <div className="relative">
        {/* Subtle Scroll Edge Affordances in Detail Pan */}
        {!isFit && viewportMetrics.canScrollLeft && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-5 z-20 rounded-l-xl bg-gradient-to-r from-slate-900/20 to-transparent"
          />
        )}
        {!isFit && viewportMetrics.canScrollRight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-5 z-20 rounded-r-xl bg-gradient-to-l from-slate-900/20 to-transparent"
          />
        )}

        <div
          ref={scrollViewportRef}
          onScroll={updateMiniMapViewport}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={finishCanvasDrag}
          onPointerLeave={finishCanvasDrag}
          onPointerCancel={finishCanvasDrag}
          onClickCapture={handleCanvasClickCapture}
          className={`w-full rounded-xl border-2 border-slate-500/80 courtyard-concrete-surface shadow-inner ${isFit
            ? "overflow-x-hidden"
            : `overflow-x-auto no-scrollbar ${isDraggingCanvas
              ? "scroll-auto cursor-grabbing"
              : "smooth-pan-scroll md:cursor-grab"
            }`
            }`}
        >
          {/* CONTINUOUS HORIZONTAL LOT CANVAS: Zone 1 [7 cols] + Gap [1 col] + Zone 2 [6 cols] */}
          <div
            className={`flex flex-col justify-between transition-[width,padding] duration-200 select-none ${isFit ? "w-full p-1.5" : "w-[1160px] sm:w-[1280px] p-2.5"
              }`}
          >
            {/* MAIN UNIFIED HORIZONTAL ALIGNMENT ROW */}
            <div
              className={`flex items-stretch ${isFit ? "gap-1 h-[196px]" : "gap-2 h-[304px]"
                }`}
            >
              {/* ========================================================= */}
              {/* LEFT SECTION: ZONE 1 (P01 to P07 Horizontally)            */}
              {/* ========================================================= */}
              <div className="flex-[7] min-w-0 flex flex-col justify-between">
                {/* Dark Green Hedge / Garden Island Strip above P01–P07 */}
                <div
                  className={`rounded-t-xl rounded-b-md hedge-island-surface border-2 border-[#142c16] shadow-inner flex flex-col items-center justify-center px-1.5 relative overflow-hidden ${isFit ? "h-[76px]" : "h-[92px]"
                    }`}
                >
                  <span
                    className={`font-black tracking-widest uppercase text-emerald-100 bg-black/40 px-2.5 py-0.5 rounded-full border border-emerald-400/30 ${isFit ? "text-[7px]" : "text-[10.5px]"
                      }`}
                  >
                    HEDGE / GARDEN ISLAND
                  </span>
                  {!isFit && (
                    <span className="text-[9.5px] font-bold text-emerald-200/90 mt-1">
                      Linear Bays · {zone1Free} of 7 Bays Free
                    </span>
                  )}
                </div>

                {/* 7 Horizontal Bays: P01 to P07 */}
                <div
                  className={`grid grid-cols-7 mt-auto ${isFit ? "gap-[2px] h-[112px]" : "gap-1.5 h-[198px]"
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
                className="flex-[1] min-w-0 rounded-xl border-x-2 border-dashed border-slate-600/80 bg-slate-300/50 flex flex-col items-center justify-between py-1.5 px-0.5 relative overflow-hidden"
                aria-label="No Parking Zone between Zone 1 and Zone 2"
                style={!isFit ? {
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, rgba(245, 158, 11, 0.09) 0px, rgba(245, 158, 11, 0.09) 8px, transparent 8px, transparent 16px)",
                } : undefined}
              >
                {/* Top Cycle / Bicycle Landmark */}
                <div
                  className="flex flex-col items-center bg-slate-800 text-slate-100 p-1 rounded border border-slate-600 shadow-2xs"
                  title="Cycle & 2-Wheeler Stand"
                >
                  <Bike className={isFit ? "w-3 h-3 text-sky-300" : "w-3.5 h-3.5 text-sky-300"} />
                  {!isFit && (
                    <span className="text-[6.5px] font-black uppercase text-sky-200 mt-0.5 leading-none">
                      CYCLE
                    </span>
                  )}
                </div>

                {/* Combined Vertical NO PARKING ZONE Label with No Parking Logo */}
                <div className="my-auto flex flex-col items-center justify-center">
                  <div
                    className={`bg-slate-900/95 text-amber-300 border border-amber-400/50 rounded flex flex-col items-center gap-1 shadow-xs ${isFit ? "px-0.5 py-1.5" : "px-1 py-2"}`}
                  >
                    <Ban className={`text-amber-400 shrink-0 ${isFit ? "w-2.5 h-2.5" : "w-3.5 h-3.5"}`} />
                    <span
                      className={`font-black uppercase tracking-widest whitespace-nowrap [writing-mode:vertical-rl] rotate-180 ${isFit ? "text-[5.5px]" : "text-[8.5px]"
                        }`}
                    >
                      NO PARKING ZONE
                    </span>
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* RIGHT SECTION: ZONE 2 (12 Bays: 6 Up and 6 Down)          */}
              {/* ========================================================= */}
              <div className="flex-[6] min-w-0 flex flex-col justify-between">
                {/* Courtyard Plaza / Steps Landmark Header above P19–P14 */}
                <div
                  className={`relative rounded-t-lg bg-slate-200 border border-slate-500/80 flex items-center justify-center px-1 shadow-xs overflow-hidden ${isFit ? "h-[18px]" : "h-[28px]"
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
                    className={`relative z-10 font-black uppercase text-slate-900 bg-white/95 px-1.5 py-0.2 rounded ${isFit ? "text-[6.5px]" : "text-[9px] tracking-widest"
                      }`}
                  >
                    {isFit ? "RG PLAZA" : "RG PLAZA · STEPS"}
                  </span>
                </div>

                {/* 2x6 Parallel Grid */}
                <div className="flex-1 flex flex-col justify-between mt-1">
                  {/* Top/Back Row: P19, P18, P17, P16, P15, P14 */}
                  <div
                    className={`grid grid-cols-6 ${isFit ? "gap-[2px] h-[85px]" : "gap-1.5 h-[130px]"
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
                  <div className={`${isFit ? "h-[4px] my-0.5" : "h-[7px] my-1"} rounded-full bg-slate-700 flex items-center`}>
                    <div className="w-full border-t border-dashed border-amber-300/80" />
                  </div>

                  {/* Bottom/Front Row: P08, P09, P10, P11, P12, P13 */}
                  <div
                    className={`grid grid-cols-6 ${isFit ? "gap-[2px] h-[85px]" : "gap-1.5 h-[130px]"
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
              className={`relative mt-1.5 rounded-b-lg rounded-t-xs bg-slate-600/85 border-t-2 border-dashed border-slate-200/80 flex flex-col justify-between overflow-hidden ${isFit ? "h-12 sm:h-13 px-1 pt-1 pb-2" : "h-[82px] px-2 pt-1.5 pb-1.5"
                }`}
            >
              {/* Zone markers as clean label text on the upper side (no pill bg/padding) */}
              <div className={`relative z-10 flex items-center ${isFit ? "gap-1" : "gap-2"}`}>
                <div className="flex-[7] min-w-0 flex items-center justify-center">
                  <span
                    className={`whitespace-nowrap text-white font-black uppercase tracking-wider drop-shadow-xs ${isFit ? "text-[8.5px] sm:text-[10px]" : "text-[11.5px]"
                      }`}
                  >
                    Zone 1 (P01–P07)
                  </span>
                </div>

                <div className="flex-[1] min-w-0" />

                <div className="flex-[6] min-w-0 flex items-center justify-center">
                  <span
                    className={`whitespace-nowrap text-white font-black uppercase tracking-wider drop-shadow-xs ${isFit ? "text-[8.5px] sm:text-[10px]" : "text-[11.5px]"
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

              {/* Campus Block Indications Along Bottom of the Road (Detail Pan Only) */}
              {!isFit && (
                <div className="relative z-10 grid grid-cols-3 items-center px-0.5">
                  <div className="justify-self-start">
                    <span className="inline-flex items-center rounded bg-slate-800/85 border border-slate-300/35 px-2 py-0.5 text-[10px] font-black tracking-wide text-slate-100 shadow-2xs">
                      F-Block
                    </span>
                  </div>

                  <div className="justify-self-center">
                    <span className="inline-flex items-center rounded bg-slate-800/85 border border-slate-300/35 px-2 py-0.5 text-[10px] font-black tracking-wide text-slate-100 shadow-2xs">
                      G-Block
                    </span>
                  </div>

                  <div className="justify-self-end">
                    <span className="inline-flex items-center rounded bg-slate-800/85 border border-slate-300/35 px-2 py-0.5 text-[10px] font-black tracking-wide text-slate-100 shadow-2xs">
                      H-Block
                    </span>
                  </div>
                </div>
              )}
            </div>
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
