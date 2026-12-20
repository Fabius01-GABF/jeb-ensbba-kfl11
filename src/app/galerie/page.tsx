import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Galerie & actualités",
  description: "Les affiches, annonces et photos de la JEB 2027, première édition à l'ENSBBA Dassa-Zoumè.",
};

const images = [
  { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40.jpeg", alt: "Affiche JEB 2027 — marraine" },
  { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40 (1).jpeg", alt: "Affiche JEB 2027 — annonce" },
  { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40 (2).jpeg", alt: "Affiche JEB 2027 — activités" },
  { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.52.jpeg", alt: "Affiche JEB 2027 — partenariats" },
];

export default function GaleriePage() {
  return (
    <>
      <PageHero
        eyebrow="09 — Galerie & actualités"
        title="Les visuels de la JEB 2027"
        description="Retrouvez ici les affiches officielles, les annonces et, bientôt, les photos de la première édition."
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-trait shadow-soft">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <p className="font-heading font-semibold text-marine text-lg">Actualités</p>
              <ul className="mt-4 space-y-3 text-sm text-gris">
                <li>• 1re édition : 5 & 6 février 2027 à l'ENSBBA Dassa-Zoumè.</li>
                <li>• Appel aux partenaires en cours.</li>
                <li>• Programme détaillé bientôt annoncé. [À confirmer]</li>
              </ul>
            </div>
            <div className="card p-6">
              <p className="font-heading font-semibold text-marine text-lg">Archives par année</p>
              <div className="mt-4 space-y-2">
                <div className="rounded-xl bg-ciel px-4 py-3 flex items-center justify-between">
                  <span className="font-semibold text-marine">2027</span>
                  <span className="text-sm text-gris">1re édition · en préparation</span>
                </div>
                <p className="text-sm text-gris">Les éditions suivantes seront archivées ici.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
