import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "À propos",
  description: "La JEB 2027 : première Journée des Étudiants Biotechnologues de l'ENSBBA, organisée par le BSFE ENSBBA à Dassa-Zoumè.",
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Une première édition pour faire rayonner la biotechnologie"
        description="La Journée des Étudiants Biotechnologues (JEB) est un rendez-vous académique et scientifique initié par le BSFE de l'ENSBBA."
      />
      <section className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-marine">La JEB, c'est quoi ?</h2>
            <p className="mt-4 text-gris leading-relaxed">
              La JEB (Journée des Étudiants Biotechnologues) est une journée scientifique et académique organisée par le
              Bureau des Étudiants (BSFE) de l'ENSBBA. Elle rassemble étudiants, enseignants, chercheurs et partenaires
              autour des enjeux et des métiers de la biotechnologie.
            </p>
            <p className="mt-4 text-gris leading-relaxed">
              Cette première édition se tient les {site.datesLong} à {site.location.display}. Elle affirme l'ambition de
              l'école et de ses étudiants : valoriser la recherche locale, montrer les projets étudiants et créer des
              passerelles avec le monde professionnel.
            </p>
          </div>
          <div className="space-y-5">
            <div className="card p-6">
              <p className="eyebrow">L'école</p>
              <p className="mt-3 font-heading font-semibold text-marine text-lg">{site.location.schoolFull} ({site.location.school})</p>
              <p className="mt-2 text-gris text-sm">{site.location.city}, {site.location.country}. L'école forme des spécialistes des biosciences et biotechnologies appliquées.</p>
            </div>
            <div className="card p-6">
              <p className="eyebrow">Le BSFE</p>
              <p className="mt-3 font-heading font-semibold text-marine text-lg">Bureau des Étudiants de l'ENSBBA</p>
              <p className="mt-2 text-gris text-sm">Le {site.organizer} porte l'organisation de la JEB 2027 et la vie associative de l'école.</p>
            </div>
            <div className="rounded-xl bg-ciel border border-trait p-5">
              <p className="font-semibold text-marine text-sm">À confirmer</p>
              <p className="mt-1 text-sm text-gris">Liste officielle des filières de l'ENSBBA et effectifs : à transmettre au comité.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
