import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/content/faq";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Infos pratiques & FAQ",
  description: "Infos pratiques, accès, hébergement et questions fréquentes sur la JEB 2027 à l'ENSBBA Dassa-Zoumè.",
};

export default function InfosPage() {
  return (
    <>
      <PageHero
        eyebrow="08 — Infos pratiques"
        title="Tout ce qu'il faut savoir"
        description="Accès, horaires, règles et réponses aux questions les plus fréquentes."
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                t: "Lieu",
                d: `${site.location.schoolFull} (${site.location.school}), ${site.location.city}, ${site.location.country}.`,
              },
              {
                t: "Dates & horaires",
                d: `${site.datesLong}, ${site.startTimeDisplay} (heure du Bénin, UTC+1).`,
              },
              {
                t: "Accès",
                d: "Depuis Cotonou, Abomey-Calavi, Parakou, Abomey et Bohicon. Itinéraire détaillé et recommandations à confirmer.",
              },
            ].map((c) => (
              <div key={c.t} className="card p-6">
                <p className="font-heading font-semibold text-marine text-lg">{c.t}</p>
                <p className="mt-2 text-gris text-sm leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-ciel border border-trait p-6">
            <p className="font-heading font-semibold text-marine">Itinéraire</p>
            <p className="mt-2 text-gris">
              L'ENSBBA se trouve à Dassa-Zoumè (Bénin). [À confirmer : adresse exacte, repères, lien Google Maps.]
            </p>
            <p className="mt-3 text-sm text-acier font-medium"> À confirmer : adresse exacte et lien d'itinéraire.</p>
          </div>

          <div className="mt-8 rounded-2xl bg-menthe border border-vert-biotech/20 p-6">
            <p className="font-heading font-semibold text-marine">Hébergement & restauration</p>
            <p className="mt-2 text-gris">
              Des recommandations d'hébergement et de restauration à proximité de l'ENSBBA seront publiées ici.
              [À confirmer : adresses et partenaires éventuels.]
            </p>
          </div>

          <div id="faq" className="mt-14">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-marine">Questions fréquentes</h2>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {faqs.map((faq, i) => (
                <details key={i} className="faq-item card p-0">
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 font-medium text-encre">
                    <span>{faq.question}</span>
                    <svg className="faq-chevron shrink-0 text-royal transition-transform" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-gris leading-relaxed border-t border-trait pt-4">{faq.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
