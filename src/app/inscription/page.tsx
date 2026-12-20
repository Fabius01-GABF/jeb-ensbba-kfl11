import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { InscriptionForm } from "./InscriptionForm";
import { passes, inscriptionConfig } from "@/content/inscription";

export const metadata: Metadata = {
  title: "Inscription",
  description:
    "Inscris-toi à la JEB 2027 (5 & 6 février 2027, ENSBBA Dassa-Zoumè). Remplis le formulaire et envoie ta demande par WhatsApp au comité.",
};

export default function InscriptionPage() {
  return (
    <>
      <section className="bg-hero-gradient text-white py-14 md:py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-adn/15 blur-3xl" aria-hidden="true" />
        <div className="container-shell relative">
          <p className="eyebrow !text-adn">04 — Inscription</p>
          <h1 className="mt-4 font-heading text-[36px] md:text-[56px] font-bold leading-tight">
            Inscris-toi à la JEB 2027
          </h1>
          <p className="mt-4 max-w-2xl text-white/85 text-lg">
            Remplis le formulaire, puis envoie le message généré par WhatsApp au numéro du comité de ton choix.
            Aucun paiement n'est effectué sur le site.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] items-start">
            <div>
              <SectionHeading
                eyebrow="Les formules"
                title="Choisis ta formule"
                subtitle={inscriptionConfig.note}
              />
              <div className="space-y-4">
                {passes.map((p) => (
                  <div key={p.id} className={`card p-5 ${p.featured ? "ring-2 ring-royal" : ""}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-heading font-semibold text-marine text-lg">{p.name}</p>
                        <p className="text-sm text-gris mt-1">{p.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-heading font-bold text-royal text-xl">{p.price}</p>
                        <span className={`mt-1 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${p.status === "Disponible" ? "bg-menthe text-vert-biotech" : p.status === "Épuisé" ? "bg-red-50 text-signal" : "bg-ciel text-acier"}`}>
                          {p.status}
                        </span>
                      </div>
                    </div>
                    {p.priceNote && <p className="mt-2 text-xs text-gris">{p.priceNote}</p>}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-ciel p-5 border border-trait">
                <p className="font-heading font-semibold text-marine">Comment ça marche ?</p>
                <ol className="mt-3 space-y-3 text-sm text-gris">
                  <li className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-royal text-white text-xs font-bold">1</span><span>Tu remplis le formulaire avec tes informations.</span></li>
                  <li className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-royal text-white text-xs font-bold">2</span><span>Tu cliques sur « Générer mon message WhatsApp ».</span></li>
                  <li className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-royal text-white text-xs font-bold">3</span><span>Tu choisis le numéro du comité et tu envoies le message. Le comité te confirme sur WhatsApp.</span></li>
                </ol>
                <p className="mt-4 text-xs text-gris">
                  Tes informations ne sont pas stockées sur ce site : elles servent uniquement à composer ton message WhatsApp.
                </p>
              </div>
            </div>

            <div>
              <InscriptionForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
