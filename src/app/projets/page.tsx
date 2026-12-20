import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { projetsIntro, filieres, criteres, distinctions } from "@/content/projets";

export const metadata: Metadata = {
  title: "Projets par filière",
  description: "Projets étudiants présentés à la JEB 2027 : principe, filières, critères, distinctions et financement.",
};

export default function ProjetsPage() {
  return (
    <>
      <PageHero
        eyebrow="03 — Projets par filière"
        title={projetsIntro.title}
        description={projetsIntro.text}
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filieres.map((f, i) => (
              <div key={i} className="card p-6">
                <div className="text-3xl" aria-hidden="true">{f.icon}</div>
                <p className="mt-4 font-heading font-semibold text-marine text-lg">{f.nom}</p>
                <p className="mt-2 text-sm text-gris">{f.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Critères" title="Ce que regarde le jury" />
              <div className="space-y-3">
                {criteres.map((c) => (
                  <div key={c.title} className="card p-5 flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ciel text-royal font-heading font-bold text-sm">
                      ✓
                    </div>
                    <div>
                      <p className="font-semibold text-encre">{c.title}</p>
                      <p className="text-sm text-gris mt-1">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading eyebrow="Distinctions" title="Des projets récompensés" />
              <div className="card p-6 bg-menthe border-vert-biotech/20">
                <ul className="space-y-3">
                  {distinctions.map((d, i) => (
                    <li key={i} className="flex gap-3 text-encre">
                      <span className="text-vert-bsfe mt-0.5" aria-hidden="true">★</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 rounded-xl bg-ciel border border-trait p-5">
                <p className="font-semibold text-marine">À confirmer</p>
                <p className="mt-1 text-sm text-gris">Règlement, jury, montants du financement, calendrier de dépôt des projets.</p>
              </div>
              <div className="mt-6 rounded-xl border-2 border-dashed border-trait p-6 text-center">
                <p className="font-heading font-semibold text-marine">Espace lauréats</p>
                <p className="mt-2 text-sm text-gris">Les projets primés seront présentés ici après la JEB 2027.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
