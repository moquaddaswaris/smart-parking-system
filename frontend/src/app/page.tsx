"use client";

import { useState, useEffect } from "react";
import { useParkingStatus } from "@/hooks/useParkingStatus";
import { useSlotFilter } from "@/hooks/useSlotFilter";
import { ActiveTab } from "@/types/parking";

import Header from "@/components/Header";
import QuickStats from "@/components/QuickStats";
import FilterBar from "@/components/FilterBar";
import CourtyardMap from "@/components/CourtyardMap";
import CampusInfoView from "@/components/CampusInfoView";
import RgiptCampusBackdrop from "@/components/RgiptCampusBackdrop";
import DashboardClock from "@/components/DashboardClock";

import { Grid, Info, WifiOff, Loader2 } from "lucide-react";

export default function Home() {
  const {
    data,
    refresh,
    isRefreshing,
    isLive,
    isConnecting,
    connectionError,
  } = useParkingStatus();

  // Filter hook handles counting and status filtering
  const {
    statusFilter,
    setStatusFilter,
    stats,
  } = useSlotFilter(data);

  // Tab navigation state: 'slots' | 'info'
  const [activeTab, setActiveTab] = useState<ActiveTab>("slots");

  // Saved parking spot in localStorage for individual mobile driver convenience
  const [savedSlotId, setSavedSlotId] = useState<number | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("visionpark_saved_slot");
      if (stored) {
        setSavedSlotId(Number(stored));
      }
    } catch {
      // LocalStorage access might fail in privacy-restricted browser contexts
    }
  }, []);

  const handleToggleSave = (slotId: number) => {
    try {
      if (savedSlotId === slotId) {
        localStorage.removeItem("visionpark_saved_slot");
        setSavedSlotId(null);
      } else {
        localStorage.setItem("visionpark_saved_slot", String(slotId));
        setSavedSlotId(slotId);
      }
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground overflow-x-clip">
      {/* RGIPT Round Building Architectural Backdrop */}
      <RgiptCampusBackdrop />

      {/* Top Mobile-First Header with Clear RGIPT Branding & Unified Live Sync */}
      <Header
        onRefresh={refresh}
        isRefreshing={isRefreshing}
        lastSync={data?.last_updated}
        isLive={isLive}
        isConnecting={isConnecting}
        connectionError={connectionError}
      />

      {/* Main Content Area */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-3 py-3 pb-8 focus:outline-none sm:px-6 sm:py-5"
      >
        <div className="flex flex-col gap-3.5">
          {/* Smart Parking Dashboard Header with View Switcher & Minimalist Date/Time */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5">
            <div>
              <h1 className="text-lg sm:text-2xl font-black tracking-tight text-foreground">
                RGIPT Smart Parking Dashboard
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-muted">
                19-Bay Courtyard · Zone 1 (7) · Zone 2 (12)
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1.5 self-start sm:self-auto">
              <DashboardClock />

              {/* Main Primary View Switcher: Parking Slots vs Lot Info */}
              <div
                role="tablist"
                aria-label="Parking Dashboard Navigation"
                className="flex items-center gap-1 rounded-xl border border-border/80 bg-card p-1 shadow-2xs"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-slots"
                  aria-selected={activeTab === "slots"}
                  aria-controls="panel-slots"
                  onClick={() => setActiveTab("slots")}
                  className={`touch-target flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-black transition cursor-pointer ${activeTab === "slots"
                    ? "bg-primary text-white shadow-xs"
                    : "text-muted hover:text-foreground hover:bg-border-subtle"
                    }`}
                >
                  <Grid className="h-3.5 w-3.5" />
                  <span>Parking Slots</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  id="tab-info"
                  aria-selected={activeTab === "info"}
                  aria-controls="panel-info"
                  onClick={() => setActiveTab("info")}
                  className={`touch-target flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-black transition cursor-pointer ${activeTab === "info"
                    ? "bg-primary text-white shadow-xs"
                    : "text-muted hover:text-foreground hover:bg-border-subtle"
                    }`}
                >
                  <Info className="h-3.5 w-3.5" />
                  <span>Lot Info</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Metrics Hero Card with 6 Up / 6 Down 19-Slot Spatial Bar */}
          <QuickStats
            stats={stats}
            slots={data?.slots || []}
          />

          {/* Active Tab View */}
          {activeTab === "slots" && (
            <div className="flex flex-col gap-3">
              {/* Filter Bar with Fitted 3-Segment Control (All / Free / Occupied) */}
              <FilterBar
                statusFilter={statusFilter}
                onFilterChange={setStatusFilter}
                counts={{
                  total: stats.total,
                  available: stats.available,
                  occupied: stats.occupied,
                }}
              />

              {/* Visual 19-Slot Courtyard Map */}
              <CourtyardMap
                slots={data?.slots || []}
                savedSlotId={savedSlotId}
                onToggleSaveSlot={handleToggleSave}
                statusFilter={statusFilter}
              />

              {/* My Parked Spot Banner: Minimalist & Theme-Consistent */}
              {savedSlotId && (
                <div className="flex items-center justify-between rounded-xl border border-border bg-card p-2.5 sm:p-3 shadow-2xs animate-in fade-in">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-11 sm:h-9 sm:w-12 shrink-0 items-center justify-center rounded-lg bg-[#1d4ed8] text-white font-mono text-xs sm:text-sm font-black tracking-tight shadow-2xs">
                      P{String(savedSlotId).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 truncate">
                      <span className="text-xs sm:text-sm font-black text-foreground block truncate">
                        My Parked Spot
                      </span>
                      <span className="text-[11px] font-semibold text-muted block truncate">
                        Bay P{String(savedSlotId).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        document.getElementById("courtyard-map")?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                      }}
                      className="touch-target rounded-lg bg-primary hover:bg-primary-hover px-2.5 py-1 text-xs font-black text-white shadow-2xs transition active:scale-95 cursor-pointer"
                    >
                      Locate
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleSave(savedSlotId)}
                      className="touch-target rounded-lg border border-border bg-card hover:bg-border-subtle px-2.5 py-1 text-xs font-bold text-muted hover:text-foreground transition active:scale-95 cursor-pointer"
                      title="Leave Spot"
                    >
                      Leave
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "info" && (
            <CampusInfoView
              savedSlotId={savedSlotId}
              onSelectSavedSlot={() => {
                setActiveTab("slots");
                setTimeout(() => {
                  document.getElementById("courtyard-map")?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                }, 80);
              }}
            />
          )}

          {/* Live Connection State Notice (Bottom End) */}
          {isConnecting && !data && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-warning-border bg-warning-light px-3.5 py-2 text-xs font-bold text-warning shadow-2xs"
            >
              <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
              <span>Connecting to VisionPark server for live slot status...</span>
            </div>
          )}

          {!isConnecting && !isLive && connectionError && (
            <div
              role="status"
              className="flex items-center justify-between gap-2 rounded-xl border border-danger-border bg-danger-light px-3.5 py-2 text-xs font-bold text-danger-dark shadow-2xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <WifiOff className="h-3.5 w-3.5 shrink-0 text-danger" />
                <span className="truncate">
                  {data
                    ? "Live connection lost — showing last received parking snapshot."
                    : "Parking server unreachable — waiting to connect."}
                </span>
              </div>
              <button
                type="button"
                onClick={refresh}
                className="shrink-0 rounded-lg border border-danger-border bg-card px-2.5 py-1 text-[11px] font-black text-danger-dark hover:bg-danger-light transition cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Minimalist Footer with 95%+ very thin warm stone top border */}
      <footer className="relative z-10 mt-auto py-3.5 px-3 sm:px-6 text-center bg-transparent">
        <div className="w-[96%] max-w-5xl mx-auto h-[1px] bg-border mb-3.5" />
        <p className="text-xs font-bold text-foreground">
          <span className="text-[15px] font-black leading-none align-[-1px] mr-0.5">©</span> 2026 VisionPark · Developed by S&amp;T Council, RGIPT
        </p>
        <p className="mt-1 text-[11px] font-semibold text-muted">
          Moquaddas Waris · Jitesh Saagar · Arin Kumar
        </p>
      </footer>
    </div>
  );
}
