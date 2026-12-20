"use client";

import { useState } from "react";
import { site } from "@/content/site";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="bg-marine text-white text-sm">
      <div className="container-shell flex items-center justify-between gap-3 py-2.5">
        <p className="font-medium leading-snug">
          <span className="text-adn font-semibold">1re édition</span>
          <span className="mx-2 text-white/40" aria-hidden="true">•</span>
          <span>{site.datesDisplay} · {site.startTimeDisplay}</span>
          <span className="mx-2 text-white/40 hidden sm:inline" aria-hidden="true">•</span>
          <span className="hidden sm:inline">{site.location.display}</span>
        </p>
        <button
          type="button"
          aria-label="Fermer le bandeau"
          className="shrink-0 rounded-md px-2 py-1 text-white/80 hover:bg-white/10 hover:text-white min-h-[32px] min-w-[32px]"
          onClick={() => setOpen(false)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
  );
}
