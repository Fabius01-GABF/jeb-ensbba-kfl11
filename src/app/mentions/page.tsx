import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Mentions légales & confidentialité",
  description: "Mentions légales et politique de confidentialité du site officiel de la JEB 2027.",
};

export default function MentionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales & confidentialité"
        description="Informations relatives au site officiel de la JEB 2027."
      />
      <section className="section-pad bg-white">
        <div className="container-shell max-w-4xl space-y-8">
          <div className="card p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold text-marine">Éditeur du site</h2>
            <p className="mt-3 text-gris leading-relaxed">
              {site.fullName} — {site.edition}<br />
              Organisée par le {site.organizer}<br />
              {site.location.schoolFull}, {site.location.display}<br />
              Contact WhatsApp : {site.contacts.whatsapp.map((w) => w.display).join(" · ")}
            </p>
            <p className="mt-3 text-sm text-acier">[À compléter : mention légale officielle, responsable de publication, numéro d'identification éventuel, adresse postale complète.]</p>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold text-marine">Hébergement</h2>
            <p className="mt-3 text-gris">Site déployé sur Vercel. [À confirmer : informations d'hébergement et nom de domaine définitif.]</p>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold text-marine">Propriété intellectuelle</h2>
            <p className="mt-3 text-gris leading-relaxed">
              Les logos ENSBBA et BSFE ENSBBA, les affiches et autres visuels de la JEB 2027 sont protégés. Leur
              reproduction est autorisée dans le cadre de la couverture média de l'événement, avec mention de la source.
            </p>
          </div>

          <div className="card p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold text-marine">Confidentialité & données personnelles</h2>
            <p className="mt-3 text-gris leading-relaxed">
              Le site ne stocke pas les informations saisies dans les formulaires. Celles-ci servent uniquement à
              composer un message pré-rempli que vous envoyez volontairement via WhatsApp au comité d'organisation.
            </p>
            <p className="mt-3 text-gris leading-relaxed">
              Le générateur « J'y serai » fonctionne entièrement dans votre navigateur : les photos importées ne sont
              jamais envoyées sur un serveur et ne sont pas conservées par le site.
            </p>
            <p className="mt-3 text-sm text-acier">[À compléter : politique complète de conservation des données, durée, droits d'accès et contact DPO si applicable.]</p>
          </div>
        </div>
      </section>
    </>
  );
}
