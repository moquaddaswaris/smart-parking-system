"use client";

import { useSyncExternalStore } from "react";

function subscribeClock(onStoreChange: () => void) {
  const intervalId = setInterval(onStoreChange, 1000);
  return () => clearInterval(intervalId);
}

function getClientSecond() {
  return Math.floor(Date.now() / 1000);
}

function getServerSecond() {
  return null;
}

const DATE_FORMATTER = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

const TIME_FORMATTER = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export default function DashboardClock() {
  const epochSecond = useSyncExternalStore(
    subscribeClock,
    getClientSecond,
    getServerSecond
  );

  if (epochSecond === null) {
    return (
      <div
        aria-hidden="true"
        className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/75 px-3 py-1 text-[11px] opacity-0 select-none"
      >
        <span>Mon, 28 Dec 2026</span>
        <span className="h-3 w-px bg-border" />
        <span className="font-mono tabular-nums">00:00:00 PM</span>
      </div>
    );
  }

  const now = new Date(epochSecond * 1000);
  const dateLabel = DATE_FORMATTER.format(now);
  const timeLabel = TIME_FORMATTER.format(now);

  return (
    <time
      dateTime={now.toISOString()}
      aria-label={`Current date and time: ${dateLabel}, ${timeLabel}`}
      className="inline-flex items-center gap-2 self-start sm:self-end rounded-full border border-border/70 bg-card/80 backdrop-blur-sm px-3 py-1 text-[11px] shadow-2xs"
    >
      <span className="font-semibold tracking-wide text-muted">
        {dateLabel}
      </span>
      <span className="h-3 w-px bg-border" aria-hidden="true" />
      <span className="font-mono font-bold tabular-nums tracking-tight text-foreground">
        {timeLabel}
      </span>
    </time>
  );
}
