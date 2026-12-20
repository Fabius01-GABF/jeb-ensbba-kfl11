import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { Countdown } from "./Countdown";

function DnaHelix() {
  // Decorative DNA helix SVG
  return (
    <svg viewBox="0 0 200 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="helixG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8CC4E0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#3A9C55" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {/* two strands */}
      <path d="M40 0 C 160 50, 160 100, 100 150 C 40 200, 40 250, 100 300 C 160 350, 160 400, 100 450 C 40 500, 40 550, 100 600" stroke="url(#helixG)" strokeWidth="3" />
      <path d="M160 0 C 40 50, 40 100, 100 150 C 160 200, 160 250, 100 300 C 40 350, 40 400, 100 450 C 160 500, 160 550, 100 600" stroke="#8CC4E0" strokeWidth="3" strokeOpacity="0.55" />
      {/* rungs */}
      {[0,60,120,180,240,300,360,420,480,540].map((y, i) => {
        const offset = (i % 2 === 0) ? 30 : -30;
        const w = 30 + Math.abs(offset) * 0.6;
        return (
          <g key={y}>
            <line x1={100 - w} y1={y + 20} x2={100 + w} y2={y + 20} stroke="#8CC4E0" strokeWidth="2" strokeOpacity="0.45" />
            <circle cx={100 - w} cy={y + 20} r="4" fill="#8CC4E0" fillOpacity="0.7" />
            <circle cx={100 + w} cy={y + 20} r="4" fill="#3A9C55" fillOpacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: "var(--degrade-hero)" }}>
      {/* organic blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-adn/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-vert-biotech/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/3 right-[15%] h-40 w-40 rounded-full bg-white/5 blur-2xl" aria-hidden="true" />

      {/* DNA helix watermark */}
      <div className="pointer-events-none absolute right-[-20px] md:right-[5%] top-1/2 -translate-y-1/2 h-[120%] w-[220px] md:w-[300px] opacity-20 helix-rotate" aria-hidden="true">
        <DnaHelix />
      </div>

      <div className="container-shell relative py-16 md:py-24 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-adn backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-vert-bsfe" aria-hidden="true" />
              1re édition · ENSBBA Dassa-Zoumè
            </p>

            <h1 className="mt-6 font-heading text-[40px] font-bold uppercase leading-[1.05] tracking-tight md:text-[64px] lg:text-[76px]">
              La Journée des{" "}
              <span className="text-adn">Étudiants Biotechnologues</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg md:text-xl text-white/90 leading-relaxed">
              <span className="italic">« {site.slogan} »</span>
            </p>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-heading text-base md:text-lg font-semibold text-white">
              <span>{site.datesDisplay}</span>
              <span className="text-adn" aria-hidden="true">•</span>
              <span>{site.startTimeDisplay}</span>
              <span className="text-adn" aria-hidden="true">•</span>
              <span className="text-white/85 font-medium">Dassa-Zoumè, Bénin</span>
            </p>

            <div className="mt-8">
              <Countdown />
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/inscription" className="btn btn-primary !bg-white !text-marine hover:!bg-ciel">
                Je m'inscris
              </Link>
              <Link href="/jy-serai" className="btn btn-ghost">
                Créer mon affiche « J'y serai »
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-vert-bsfe" aria-hidden="true" />
                +700 participants attendus
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-vert-bsfe" aria-hidden="true" />
                2 jours
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-vert-bsfe" aria-hidden="true" />
                Panel · Projets · Financement
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/20 bg-white/5 shadow-2xl">
              <Image
                src="/affiches/WhatsApp Image 2026-12-18 at 14.10.40.jpeg"
                alt="Affiche officielle de la JEB 2027 — Journée des Étudiants Biotechnologues, 5 & 6 février 2027 à l'ENSBBA Dassa-Zoumè"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-marine/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div className="rounded-xl bg-white/95 px-3 py-2 text-marine shadow-soft">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-royal">JEB 2027</p>
                  <p className="text-[13px] font-medium">Dassa-Zoumè, Bénin</p>
                </div>
              </div>
            </div>
            {/* floating mini card */}
            <div className="absolute -left-2 md:-left-6 bottom-10 hidden sm:block rounded-2xl bg-white p-4 shadow-soft border border-trait max-w-[220px]">
              <p className="font-heading text-2xl font-bold text-marine">1re</p>
              <p className="text-sm text-gris leading-snug">édition d'un rendez-vous scientifique étudiant au Bénin.</p>
            </div>
          </div>
        </div>
      </div>

      {/* bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 translate-y-px" aria-hidden="true">
        <svg viewBox="0 0 1440 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
          <path d="M0 70L60 62C120 54 240 38 360 30C480 22 600 22 720 28C840 34 960 46 1080 50C1200 54 1320 50 1380 48L1440 46V70H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
