"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoPair } from "./LogoPair";
import { navItems } from "@/content/navigation";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur border-b transition-shadow ${
        scrolled ? "shadow-soft border-trait" : "border-transparent"
      }`}
    >
      <div className="container-shell flex items-center justify-between gap-4 py-3">
        <Link href="/" className="shrink-0" aria-label="Accueil JEB 2027">
          <LogoPair size="sm" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-[13px] font-medium text-gris hover:text-marine hover:bg-ciel transition"
            >
              <span className="mr-1.5 font-heading text-[11px] font-semibold text-royal">
                {item.number}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/inscription" className="btn btn-primary !py-2.5 !px-5 !text-sm">
            Je m'inscris
          </Link>
        </div>

        <button
          type="button"
          className="xl:hidden inline-flex items-center justify-center rounded-lg border border-trait p-2.5 text-marine min-h-[44px] min-w-[44px]"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-nav" className="xl:hidden fixed inset-0 top-[73px] z-40 bg-marine text-white overflow-y-auto">
          <div className="container-shell py-8 flex flex-col gap-2">
            <p className="eyebrow !text-adn mb-4">Navigation</p>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 rounded-xl px-4 py-4 text-lg font-heading font-semibold hover:bg-white/10"
              >
                <span className="text-adn text-sm">{item.number}</span>
                {item.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-6">
              <Link href="/inscription" onClick={() => setMobileOpen(false)} className="btn btn-primary !w-full !bg-white !text-marine">
                Je m'inscris
              </Link>
              <Link href="/jy-serai" onClick={() => setMobileOpen(false)} className="btn btn-ghost !w-full">
                Créer mon affiche
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
