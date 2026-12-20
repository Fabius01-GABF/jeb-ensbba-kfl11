import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { comiteIntro, poles } from "@/content/comite";

export const metadata: Metadata = {
  title: "Comité d'organisation",
  description: "L'équipe du BSFE ENSBBA derrière la première édition de la JEB 2027.",
};

export default function ComitePage() {
  return (
    <>
      <PageHero
        eyebrow="06 — Comité"
        title="L'équipe derrière la JEB 2027"
        description={comiteIntro}
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {poles.map((p) => (
              <div key={p.nom} className="card p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ciel text-royal">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                  </div>
                  <p className="font-heading font-semibold text-marine text-lg">{p.nom}</p>
                </div>
                <p className="mt-3 text-sm text-gris">{p.description}</p>
                <div className="mt-4 border-t border-trait pt-4">
                  {p.membres.map((m, i) => (
                    <p key={i} className="text-sm text-encre">
                      <span className="font-medium">{m.nom}</span>
                      <span className="text-gris"> — {m.role}</span>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gris">
            Les noms, fonctions et contacts seront ajoutés dès validation par le comité.
          </p>
        </div>
      </section>
    </>
  );
}
