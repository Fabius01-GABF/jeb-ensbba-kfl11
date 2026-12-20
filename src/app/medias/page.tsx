import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Espace médias",
  description: "Kit média de la JEB 2027 : logos et affiches officiels à télécharger, informations et contact presse.",
};

const assets = [
  { label: "Logo ENSBBA", src: "/logos/ensbba_logo.png", file: "ensbba_logo.png" },
  { label: "Logo BSFE ENSBBA", src: "/logos/bsfe_ensbba.png", file: "bsfe_ensbba.png" },
  { label: "Affiche — marraine", src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40.jpeg", file: "affiche-marraine.jpeg" },
  { label: "Affiche — annonce", src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40 (1).jpeg", file: "affiche-annonce.jpeg" },
  { label: "Affiche — activités", src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40 (2).jpeg", file: "affiche-activites.jpeg" },
  { label: "Affiche — partenariats", src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.52.jpeg", file: "affiche-partenariats.jpeg" },
];

export default function MediasPage() {
  return (
    <>
      <PageHero
        eyebrow="Espace médias"
        title="Kit média JEB 2027"
        description="Logos et visuels officiels pour parler de la première Journée des Étudiants Biotechnologues."
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((a) => (
              <div key={a.file} className="card p-5">
                <div className="relative mx-auto h-40 w-full max-w-[220px]">
                  <Image src={a.src} alt={a.label} fill className="object-contain" sizes="220px" />
                </div>
                <p className="mt-4 font-heading font-semibold text-marine text-center">{a.label}</p>
                <a className="mt-3 block text-center text-sm font-semibold text-royal hover:underline underline-offset-4" href={a.src} download={a.file}>
                  Télécharger
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <p className="font-heading font-semibold text-marine text-lg">Informations clés</p>
              <ul className="mt-4 space-y-2 text-sm text-gris">
                <li><span className="font-medium text-marine">Événement :</span> {site.fullName} — {site.edition}</li>
                <li><span className="font-medium text-marine">Dates :</span> {site.datesLong}, {site.startTimeDisplay}</li>
                <li><span className="font-medium text-marine">Lieu :</span> {site.location.display}</li>
                <li><span className="font-medium text-marine">Slogan :</span> « {site.slogan} »</li>
                <li><span className="font-medium text-marine">Organisation :</span> {site.organizer}</li>
              </ul>
            </div>
            <div className="card p-6 bg-ciel">
              <p className="font-heading font-semibold text-marine text-lg">Contact presse & communication</p>
              <p className="mt-3 text-sm text-gris">Pour une demande presse ou l'utilisation des visuels, écrivez au comité sur WhatsApp.</p>
              <div className="mt-4 space-y-2">
                {site.contacts.whatsapp.map((w) => (
                  <a key={w.number} className="block text-sm font-semibold text-royal hover:underline underline-offset-4" href={buildWhatsAppLink(w.number, "Bonjour, je suis journaliste / communicateur et je souhaite obtenir des informations presse sur la JEB 2027.")} target="_blank" rel="noopener noreferrer">
                    {w.display} →
                  </a>
                ))}
              </div>
              <p className="mt-4 text-sm text-gris">E-mail : {site.contacts.email}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
