import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { marraine } from "@/content/marraine";

export const metadata: Metadata = {
  title: "La marraine",
  description: "La marraine de la JEB 2027 : Vice-Rectrice chargée des Affaires Académiques. Nom et message officiels à confirmer.",
};

export default function MarrainePage() {
  return (
    <>
      <PageHero
        eyebrow="02 — La marraine"
        title="Une marraine pour porter l'excellence"
        description="La JEB 2027 est placée sous le parrainage de la Vice-Rectrice chargée des Affaires Académiques."
      />
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] border-2 border-vert-biotech/30" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ciel">
              <Image src={marraine.photo} alt={marraine.photoAlt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
            </div>
            <p className="mt-3 text-xs text-gris">{marraine.photoNote}</p>
          </div>
          <div>
            <p className="eyebrow">Marraine de la 1re édition</p>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl font-bold text-marine">{marraine.nom}</h2>
            <p className="mt-2 text-lg text-acier font-medium">{marraine.titre}</p>
            <p className="mt-2 text-sm text-gris">{marraine.institution}</p>
            <div className="mt-7 border-l-4 border-vert-biotech bg-menthe p-5 rounded-r-xl">
              <p className="text-lg italic text-marine leading-relaxed">{marraine.citation}</p>
            </div>
            <p className="mt-6 text-gris leading-relaxed">{marraine.bio}</p>
            <div className="mt-6 rounded-xl bg-ciel p-4 border border-trait">
              <p className="font-semibold text-marine text-sm">Informations à confirmer</p>
              <p className="mt-1 text-sm text-gris">Nom complet, biographie courte, citation officielle et accord de publication de la photo.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
