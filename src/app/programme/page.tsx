import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { programmeDays, programmeNote } from "@/content/programme";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Programme",
  description: "Le programme de la JEB 2027 : panel, projets par filière, historique de l'ENSBBA, financement et distinctions. 5 & 6 février 2027 à Dassa-Zoumè.",
};

export default function ProgrammePage() {
  return (
    <>
      <PageHero
        eyebrow="01 — Programme"
        title="Le programme de la JEB 2027"
        description={programmeNote}
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-2">
            {programmeDays.map((day) => (
              <div key={day.id} className="card p-6 md:p-8">
                <div className="flex items-center justify-between gap-4 mb-6 pb-5 border-b border-trait">
                  <div>
                    <p className="font-heading text-sm font-semibold text-royal uppercase tracking-wider">{day.label}</p>
                    <h2 className="font-heading text-2xl font-bold text-marine mt-1">{day.date}</h2>
                  </div>
                  <span className="tag">{site.location.city}</span>
                </div>
                <ul className="space-y-6">
                  {day.items.map((item, i) => (
                    <li key={i} className="flex gap-4 md:gap-6">
                      <div className="w-20 shrink-0">
                        <span className="inline-block rounded-lg bg-ciel px-3 py-1.5 font-heading text-sm font-semibold text-marine">
                          {item.time}
                        </span>
                      </div>
                      <div className="pb-6 border-b border-trait last:border-0 last:pb-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-heading font-semibold text-encre text-lg">{item.title}</h3>
                          <span className="tag tag-green">{item.tag}</span>
                        </div>
                        <p className="text-gris text-sm leading-relaxed">{item.description}</p>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gris">
                          <span><span className="font-medium text-marine">Lieu :</span> {item.location}</span>
                          <span><span className="font-medium text-marine">Intervenant :</span> {item.speaker}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-menthe border border-vert-biotech/20 p-6 md:p-8">
            <p className="font-heading font-semibold text-marine text-lg">Programme détaillé à venir</p>
            <p className="mt-2 text-gris max-w-3xl">
              Les horaires précis, les intervenants, les salles et la cérémonie d'ouverture/clôture seront confirmés par le comité d'organisation.
              Cette page sera mise à jour dès validation.
            </p>
            <p className="mt-3 text-sm text-acier font-medium">
              À confirmer : horaires heure par heure, salles, intervenants, cérémonie d'ouverture et de clôture.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
