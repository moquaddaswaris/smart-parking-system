"use client";

import Image from "next/image";
import { RefreshCw } from "lucide-react";

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
  lastSync?: string;
  isLive?: boolean;
  isConnecting?: boolean;
  connectionError?: string | null;
}

export default function Header({
  onRefresh,
  isRefreshing,
  lastSync,
  isLive = false,
  isConnecting = false,
  connectionError = null,
}: HeaderProps) {
  const statusDotClass = isLive
    ? "bg-emerald-500 animate-pulse"
    : isConnecting
      ? "bg-amber-500 animate-pulse"
      : "bg-danger";

  const statusLabel = isLive
    ? lastSync
      ? lastSync.split(" ")[1] || lastSync
      : "Live"
    : isConnecting
      ? "Connecting..."
      : "Offline";

  const statusHint = isRefreshing
    ? "Refreshing live parking data"
    : isLive
      ? "Live connection active — tap to refresh"
      : isConnecting
        ? "Connecting to parking server"
        : connectionError || "Server offline — tap to retry";
  return (
    <header className="sticky top-0 z-40 border-t-2 border-primary/75 border-b border-white/65 bg-white/45 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_12px_32px_-6px_rgba(107,68,43,0.18),0_4px_12px_-2px_rgba(35,25,18,0.08)]">
      <div className="mx-auto flex h-14 sm:h-16 max-w-5xl items-center justify-between px-3.5 sm:px-6">
        {/* RGIPT Smart Parking Product Brand */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          {/* Clear, Enlarged Logo without outer white box or border */}
          <div className="relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 flex items-center justify-center">
            <Image
              src="/rgipt-logo.png"
              alt="RGIPT Logo"
              width={44}
              height={44}
              sizes="44px"
              className="h-full w-full object-contain drop-shadow-2xs select-none"
              priority
              fetchPriority="high"
            />
          </div>

          <span
            className="h-6 w-[1.5px] rounded-full bg-border/80 shrink-0"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1.5 min-w-0">
            <Image
              src="/visionpark-mark.png"
              alt="VisionPark Logo"
              width={32}
              height={32}
              sizes="32px"
              className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 object-contain drop-shadow-2xs select-none"
              priority
              fetchPriority="high"
            />
            <div className="min-w-0 truncate leading-tight">
              <span className="text-base sm:text-xl font-black tracking-tight text-foreground block truncate">
                Vision<span className="text-primary">Park</span>
              </span>
              <p className="text-[11px] font-bold text-muted tracking-wide truncate">
                RGIPT Smart Parking
              </p>
            </div>
          </div>
        </div>

        {/* Combined Live Sync Status & Refresh Button */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label={statusHint}
            title={statusHint}
            className="touch-target flex items-center gap-1.5 sm:gap-2 rounded-full border border-border bg-card/85 hover:bg-border-subtle px-2.5 sm:px-3 py-1.5 text-foreground shadow-2xs transition active:scale-95 disabled:opacity-60 cursor-pointer"
          >
            <span className={`h-2 w-2 rounded-full shrink-0 ${statusDotClass}`} />
            <span className="font-mono text-[11px] sm:text-xs font-extrabold tabular-nums text-foreground">
              {statusLabel}
            </span>
            <RefreshCw
              className={`h-3.5 w-3.5 text-primary shrink-0 transition-transform ${isRefreshing ? "animate-spin" : ""
                }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
