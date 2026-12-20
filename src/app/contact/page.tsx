import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacte le comité d'organisation de la JEB 2027 par WhatsApp ou consulte les informations de contact.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Une question ? Écris-nous"
        description="Le comité JEB 2027 te répond sur WhatsApp. Pour un partenariat, une inscription ou une information générale, on est là."
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="card p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold text-marine">WhatsApp (canal principal)</h2>
              <p className="mt-3 text-gris">Clique sur un numéro pour ouvrir WhatsApp avec un message prêt à envoyer.</p>
              <div className="mt-6 space-y-4">
                {site.contacts.whatsapp.map((w) => (
                  <a
                    key={w.number}
                    href={buildWhatsAppLink(w.number, "Bonjour Comité JEB 2027, je vous contacte au sujet de la Journée des Étudiants Biotechnologues (5 & 6 février 2027, ENSBBA Dassa-Zoumè).")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-2xl border border-trait p-4 hover:bg-ciel transition"
                  >
                    <div>
                      <p className="font-semibold text-encre">{w.label}</p>
                      <p className="text-gris text-sm">{w.display}</p>
                    </div>
                    <span className="btn btn-whatsapp !py-2.5 !px-4 !text-sm">Ouvrir WhatsApp</span>
                  </a>
                ))}
              </div>
              <p className="mt-6 text-sm text-gris">
                <span className="font-medium text-marine">E-mail :</span> {site.contacts.email}
              </p>
            </div>

            <div className="card p-6 md:p-8 bg-ciel">
              <h2 className="font-heading text-2xl font-bold text-marine">Informations utiles</h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-marine">Événement</dt>
                  <dd className="text-gris mt-1">{site.fullName} — {site.edition}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-marine">Dates</dt>
                  <dd className="text-gris mt-1">{site.datesLong}, {site.startTimeDisplay}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-marine">Lieu</dt>
                  <dd className="text-gris mt-1">{site.location.schoolFull} ({site.location.school}), {site.location.city}, {site.location.country}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-marine">Organisation</dt>
                  <dd className="text-gris mt-1">{site.organizer}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-marine">Réseaux sociaux</dt>
                  <dd className="text-gris mt-1">[À compléter : liens Facebook / Instagram / LinkedIn]</dd>
                </div>
              </dl>
              <div className="mt-8 rounded-xl bg-white p-4 border border-trait">
                <p className="font-medium text-marine">Tu veux devenir partenaire ?</p>
                <p className="text-sm text-gris mt-1">Consulte la page Partenaires pour voir les formules et envoyer une demande.</p>
                <a href="/partenaires" className="inline-flex mt-3 text-sm font-semibold text-royal hover:underline underline-offset-4">Voir les partenariats →</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
