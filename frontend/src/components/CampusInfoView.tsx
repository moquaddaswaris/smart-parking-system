"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Shield,
  Clock,
  MapPin,
  PhoneCall,
  Building2,
  Code2,
  CheckCircle2,
  Ban,
  Bike,
  Gauge,
} from "lucide-react";

interface CampusInfoViewProps {
  savedSlotId: number | null;
  onSelectSavedSlot: () => void;
}

interface DeveloperProfile {
  name: string;
  initials: string;
  roll: string;
  url: string;
  photo: string;
  ringClass: string;
  rollClass: string;
  hoverTextClass: string;
}

const DEVELOPERS: DeveloperProfile[] = [
  {
    name: "Moquaddas Waris",
    initials: "MW",
    roll: "24CD3026",
    url: "https://moquaddaswaris.me",
    photo: "/team/moquaddas.jpg",
    ringClass: "border-primary/40 group-hover:border-primary",
    rollClass: "text-primary",
    hoverTextClass: "group-hover:text-primary",
  },
  {
    name: "Jitesh Saagar",
    initials: "JS",
    roll: "24MC3041",
    url: "https://jiteshsaagar.me",
    photo: "/team/jitesh.jpg",
    ringClass: "border-[#1e5f74]/40 group-hover:border-[#1e5f74]",
    rollClass: "text-[#1e5f74]",
    hoverTextClass: "group-hover:text-[#1e5f74]",
  },
  {
    name: "Arin Kumar",
    initials: "AK",
    roll: "24IT3008",
    url: "https://arinkumar.me",
    photo: "/team/arin.jpg",
    ringClass: "border-emerald-600/35 group-hover:border-emerald-600",
    rollClass: "text-emerald-700",
    hoverTextClass: "group-hover:text-emerald-700",
  },
];

export default function CampusInfoView({
  savedSlotId,
  onSelectSavedSlot,
}: CampusInfoViewProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div id="panel-info" role="tabpanel" aria-labelledby="tab-info" className="space-y-4">
      {/* Saved Spot Quick Bar */}
      {savedSlotId && (
        <div className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-foreground shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-10 items-center justify-center rounded-lg bg-primary text-white font-mono text-xs font-black shadow-2xs">
              P{String(savedSlotId).padStart(2, "0")}
            </span>
            <div>
              <p className="text-xs font-black text-foreground">
                My Parked Spot
              </p>
              <p className="text-[11px] font-semibold text-muted">
                Courtyard Bay P{String(savedSlotId).padStart(2, "0")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onSelectSavedSlot}
            className="touch-target rounded-lg bg-primary hover:bg-primary-hover px-3 py-1.5 text-xs font-black text-white shadow-2xs transition-colors active:scale-95 cursor-pointer"
          >
            Locate
          </button>
        </div>
      )}

      {/* Campus Lot Information Card */}
      <div className="rounded-2xl border-2 border-card-border bg-card p-4 sm:p-5 shadow-2xs space-y-4">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border pb-3.5">
          <div className="flex items-start gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light border border-border p-1.5 shadow-2xs">
              <Image
                src="/visionpark-mark.png"
                alt="VisionPark Logo"
                width={32}
                height={32}
                sizes="32px"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-base font-black text-foreground sm:text-lg leading-tight">
                RGIPT Smart Campus Parking
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-muted">
                Rajiv Gandhi Institute of Petroleum Technology, Jais, Amethi, UP – 229304
              </p>
            </div>
          </div>
        </div>

        {/* Primary Courtyard Location Highlight */}
        <div className="rounded-xl border border-primary/25 bg-primary-light/65 p-3.5">
          <div className="flex items-start gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-black text-foreground">
                Behind Admin Building &amp; RG Plaza
              </h4>
              <p className="mt-0.5 text-xs font-semibold text-muted">
                Near Vidyasagar Hostel and Subhash Chandra Bose Hostel
              </p>
            </div>
          </div>
        </div>

        {/* System Details Grid */}
        <div className="grid gap-2.5 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-border bg-border-subtle/70 p-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card border border-border text-primary">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-foreground">Operational Hours</h4>
              <p className="mt-0.5 text-xs font-semibold text-muted">
                24/7 Automated Vision Monitoring
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-border-subtle/70 p-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card border border-border text-primary">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-foreground">Courtyard Layout</h4>
              <p className="mt-0.5 text-xs font-semibold text-muted">
                Zone 1 (7 Linear) · No Parking · Zone 2 (6 Up / 6 Down)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-border-subtle/70 p-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card border border-border text-primary">
              <PhoneCall className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-foreground">Campus Security &amp; Helpdesk</h4>
              <p className="mt-0.5 text-xs font-semibold text-muted">
                Security Control Gate 1
              </p>
            </div>
          </div>
        </div>

        {/* Driver Guidelines & Parking Rules */}
        <div className="rounded-xl border border-border bg-border-subtle/70 p-3.5">
          <div className="flex items-center gap-2 text-xs font-black text-foreground">
            <Shield className="h-4 w-4 text-primary" />
            <span>Driver Guidelines &amp; Courtyard Rules</span>
          </div>
          <ul className="mt-2.5 grid gap-2 text-xs font-semibold text-muted">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>Park centered within designated bay markings (Green = Free, Red = Occupied).</span>
            </li>
            <li className="flex items-start gap-2">
              <Ban className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
              <span>Strictly <strong>NO PARKING</strong> in the central buffer zone between Zone 1 and Zone 2.</span>
            </li>
            <li className="flex items-start gap-2">
              <Bike className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
              <span>Use the designated central stand for bicycles and two-wheelers.</span>
            </li>
            <li className="flex items-start gap-2">
              <Gauge className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
              <span>Keep vehicle speed under 15 km/h along the courtyard drive aisle.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Development Team Card */}
      <div className="rounded-2xl border-2 border-card-border bg-card p-4 sm:p-5 shadow-2xs">
        <div className="flex items-start justify-between border-b border-border pb-3 gap-2">
          <div className="flex items-start gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-2xs">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-foreground sm:text-base">
                Development &amp; Engineering Team
              </h3>
              <p className="text-[11px] font-semibold text-muted">
                Smart Parking System · RGIPT
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-flex shrink-0 items-center rounded-lg bg-border-subtle border border-border px-2.5 py-1 text-[11px] font-black text-foreground">
            RGIPT
          </span>
        </div>

        {/* 3 Developer Profile Cards */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {DEVELOPERS.map((dev) => (
            <a
              key={dev.roll}
              href={dev.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border-2 border-border bg-card p-4 transition-all hover:border-primary/60 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              title={dev.name}
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className={`relative h-20 w-20 rounded-full border-2 p-0.5 bg-border-subtle shadow-xs overflow-hidden transition-colors flex items-center justify-center ${dev.ringClass}`}
                >
                  {failedImages[dev.roll] ? (
                    <span className={`text-lg font-black ${dev.rollClass}`}>
                      {dev.initials}
                    </span>
                  ) : (
                    <Image
                      src={dev.photo}
                      width={80}
                      height={80}
                      sizes="80px"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [dev.roll]: true }))
                      }
                      alt={dev.name}
                      className="h-full w-full object-cover rounded-full"
                    />
                  )}
                </div>
                <h4
                  className={`mt-2.5 text-sm font-black text-foreground transition-colors ${dev.hoverTextClass}`}
                >
                  {dev.name}
                </h4>
                <p className={`font-mono text-xs font-bold mt-0.5 ${dev.rollClass}`}>
                  {dev.roll}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
