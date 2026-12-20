import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";
import { partenairesIntro, tiers, dossierPartenariat } from "@/content/partenaires";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { PartenaireForm } from "./PartenaireForm";

export const metadata: Metadata = {
  title: "Partenaires & sponsors",
  description:
    "Devenez partenaire de la JEB 2027 : formules financières, techniques et médias. +700 participants attendus à l'ENSBBA Dassa-Zoumè.",
};

export default function PartenairesPage() {
  return (
    <>
      <PageHero
        eyebrow="07 — Partenaires & sponsors"
        title="Associez votre marque à la JEB 2027"
        description="La première édition d'un rendez-vous scientifique étudiant au Bénin. Nous accueillons des partenaires financiers, techniques et médias."
      />

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-heading text-4xl font-bold text-marine md:text-5xl">{partenairesIntro.headline}</p>
              <p className="mt-5 text-lg text-gris leading-relaxed">{partenairesIntro.text}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppLink(
                    site.contacts.whatsapp[0].number,
                    "Bonjour, nous souhaitons devenir partenaires de la JEB 2027 (5 & 6 février 2027, ENSBBA Dassa-Zoumè). Pouvez-vous nous transmettre le dossier de partenariat ?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  Écrire au comité sur WhatsApp
                </a>
                {dossierPartenariat.available ? (
                  <a className="btn btn-secondary" href={dossierPartenariat.href} download>
                    {dossierPartenariat.label}
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-ciel px-5 py-3 text-sm font-medium text-acier">
                    Dossier PDF disponible prochainement
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "+700", l: "participants attendus" },
                { n: "2", l: "jours d'événement" },
                { n: "1re", l: "édition à construire ensemble" },
                { n: "3", l: "formules de partenariat" },
              ].map((s) => (
                <div key={s.l} className="card p-5">
                  <p className="font-heading text-3xl font-bold text-royal">{s.n}</p>
                  <p className="mt-2 text-sm text-gris">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ciel">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Formules"
            title="Trois façons de nous accompagner"
            subtitle="Choisissez la formule qui correspond à votre apport. Les contreparties détaillées seront précisées dans le dossier de partenariat."
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {tiers.map((t, i) => (
              <div key={t.id} className={`card p-6 ${i === 0 ? "ring-2 ring-royal" : ""}`}>
                <p className="font-heading text-xl font-bold text-marine">{t.name}</p>
                <p className="mt-2 text-sm text-gris">{t.description}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-royal">Votre apport</p>
                <ul className="mt-2 space-y-2">
                  {t.apport.map((a, j) => (
                    <li key={j} className="flex gap-2 text-sm text-encre">
                      <span className="text-acier" aria-hidden="true">•</span><span>{a}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-vert-biotech">Contreparties</p>
                <ul className="mt-2 space-y-2">
                  {t.contreparties.map((c, j) => (
                    <li key={j} className="flex gap-2 text-sm text-encre">
                      <span className="mt-0.5 text-vert-bsfe" aria-hidden="true">✓</span><span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="devenir-partenaire" className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Devenir partenaire"
                title="Parlons de votre accompagnement"
                subtitle="Remplissez ce formulaire pour préparer votre message WhatsApp. Aucune donnée n'est stockée sur le site."
              />
            </div>
            <PartenaireForm />
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white">
        <div className="container-shell">
          <div className="rounded-2xl border-2 border-dashed border-trait p-8 text-center">
            <p className="font-heading font-semibold text-marine">Ils nous soutiennent</p>
            <p className="mt-3 text-gris">Le mur des partenaires se construit. Soyez le premier partenaire de la JEB 2027.</p>
          </div>
        </div>
      </section>
    </>
  );
}
