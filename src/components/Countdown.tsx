"use client";

import { useEffect, useMemo, useState } from "react";
import { site } from "@/content/site";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number; state: "before" | "during" | "after" };

function compute(target: number): TimeLeft {
  const now = Date.now();
  const diff = target - now;
  const endOfEvent = new Date("2027-02-06T17:00:00Z").getTime(); // 18:00 Benin approx end
  if (now >= target && now <= endOfEvent) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, state: "during" };
  }
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, state: "after" };
  }
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    state: "before",
  };
}

export function Countdown() {
  const target = useMemo(() => new Date(site.countdownTargetISO).getTime(), []);
  const [t, setT] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setT(compute(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (!t) {
    return <div className="h-[88px]" aria-hidden="true" />;
  }

  if (t.state === "during") {
    return (
      <div className="inline-flex rounded-2xl border border-white/25 bg-white/10 px-6 py-4 backdrop-blur">
        <p className="font-heading text-2xl md:text-3xl font-bold text-white">C'est aujourd'hui ! 🎉</p>
      </div>
    );
  }
  if (t.state === "after") {
    return (
      <div className="inline-flex rounded-2xl border border-white/25 bg-white/10 px-6 py-4 backdrop-blur">
        <p className="font-heading text-2xl md:text-3xl font-bold text-white">Merci d'avoir vécu la JEB.</p>
      </div>
    );
  }

  const blocks = [
    { value: t.days, label: "Jours" },
    { value: t.hours, label: "Heures" },
    { value: t.minutes, label: "Minutes" },
    { value: t.seconds, label: "Secondes" },
  ];

  return (
    <div className="flex flex-wrap gap-3 md:gap-4" aria-label="Compte à rebours avant la JEB 2027" role="timer">
      {blocks.map((b) => (
        <div
          key={b.label}
          className="min-w-[78px] md:min-w-[96px] rounded-2xl border border-white/20 bg-white/10 px-3 py-3 text-center backdrop-blur"
        >
          <div className="font-heading text-3xl md:text-4xl font-bold tabular-nums text-white">
            {String(b.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[11px] md:text-xs font-medium uppercase tracking-[0.14em] text-adn">
            {b.label}
          </div>
        </div>
      ))}
    </div>
  );
}
