import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";
import { programmeDays, programmeNote } from "@/content/programme";
import { marraine } from "@/content/marraine";
import { filieres } from "@/content/projets";
import { passes, inscriptionConfig } from "@/content/inscription";
import { poles } from "@/content/comite";
import { partenairesIntro, tiers } from "@/content/partenaires";
import { faqs } from "@/content/faq";
import { buildWhatsAppLink } from "@/lib/whatsapp";

function Pill({ children, green }: { children: React.ReactNode; green?: boolean }) {
  return <span className={green ? "tag tag-green" : "tag"}>{children}</span>;
}

export default function Home() {
  const wa = site.contacts.whatsapp[0];
  const waLink = buildWhatsAppLink(
    wa.number,
    "Bonjour, je vous contacte au sujet de la JEB 2027 (5 & 6 février 2027, ENSBBA Dassa-Zoumè)."
  );

  return (
    <>
      <Hero />

      {/* À propos */}
      <section id="a-propos" className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="À propos"
                title="Une première édition pour faire rayonner la biotechnologie"
                subtitle="La Journée des Étudiants Biotechnologues (JEB) est le rendez-vous académique et scientifique initié par le BSFE de l'ENSBBA. Pendant deux jours, étudiants, enseignants et partenaires se retrouvent pour apprendre, présenter des projets, échanger et construire l'avenir."
              />
              <p className="text-gris leading-relaxed">
                Organisée à  l'École Nationale Supérieure des Biosciences et Biotechnologies Appliquées
                de Dassa-Zoumè, la JEB 2027 met en lumière le talent des étudiants, la recherche locale
                et le potentiel de la biotechnologie au service du Bénin et de l'Afrique.
              </p>
              <div className="mt-6">
                <Link href="/a-propos" className="inline-flex items-center gap-2 font-semibold text-royal hover:underline underline-offset-4">
                  Découvrir la JEB
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "+700", label: "participants attendus" },
                { value: "2", label: "jours de rencontres" },
                { value: "1re", label: "édition historique" },
              ].map((s) => (
                <div key={s.label} className="card p-5 text-center">
                  <p className="font-heading text-3xl md:text-4xl font-bold text-marine">{s.value}</p>
                  <p className="mt-2 text-sm text-gris leading-snug">{s.label}</p>
                </div>
              ))}
              <div className="col-span-3 card p-5 bg-ciel border-ciel flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-royal/10 flex items-center justify-center text-royal shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 2v6l4 2"/><circle cx="12" cy="14" r="8"/></svg>
                </div>
                <p className="text-sm text-marine leading-relaxed">
                  <span className="font-semibold">Le fil conducteur :</span> valoriser les projets étudiants,
                  créer des passerelles avec les professionnels et inspirer la prochaine génération de biotechnologues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 Programme */}
      <section id="programme" className="section-pad bg-ciel">
        <div className="container-shell">
          <SectionHeading
            number="01"
            eyebrow="Programme"
            title="Deux jours pour apprendre, présenter et vibrer"
            subtitle={programmeNote}
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {programmeDays.map((day) => (
              <div key={day.id} className="card p-6 md:p-7">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <p className="font-heading text-sm font-semibold text-royal uppercase tracking-wider">{day.label}</p>
                    <h3 className="font-heading text-xl font-bold text-marine mt-1">{day.date}</h3>
                  </div>
                  <span className="tag">{day.items.length} temps forts</span>
                </div>
                <ul className="space-y-4">
                  {day.items.map((item, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="w-20 shrink-0 pt-0.5">
                        <span className="font-heading text-sm font-semibold text-acier">{item.time}</span>
                      </div>
                      <div className="border-l-2 border-trait pl-4 pb-1">
                        <p className="font-semibold text-encre">{item.title}</p>
                        <p className="text-sm text-gris mt-1">{item.description}</p>
                        <div className="mt-2"><Pill green={item.tag === "Projets"}>{item.tag}</Pill></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/programme" className="btn btn-secondary">Voir le programme complet</Link>
          </div>
        </div>
      </section>

      {/* 02 Marraine */}
      <section id="marraine" className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[28px] border-2 border-vert-biotech/30" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ciel">
                <Image
                  src={marraine.photo}
                  alt={marraine.photoAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
              <p className="mt-3 text-xs text-gris">{marraine.photoNote}</p>
            </div>
            <div>
              <SectionHeading
                number="02"
                eyebrow="La marraine"
                title="Une marraine engagée pour la science et l'excellence"
                subtitle="La 1re édition de la JEB est placée sous le parrainage de la Vice-Rectrice chargée des Affaires Académiques."
              />
              <div className="card p-6 border-l-4 border-l-vert-biotech">
                <p className="font-heading text-lg font-semibold text-marine">{marraine.nom}</p>
                <p className="text-acier font-medium mt-1">{marraine.titre}</p>
                <p className="mt-4 text-gris leading-relaxed italic">{marraine.citation}</p>
              </div>
              <p className="mt-5 text-sm text-gris">
                Le nom complet et le message officiel seront publiés après validation du comité.
              </p>
              <div className="mt-6">
                <Link href="/marraine" className="btn btn-secondary">En savoir plus</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 Projets */}
      <section id="projets" className="section-pad bg-menthe/40">
        <div className="container-shell">
          <SectionHeading
            number="03"
            eyebrow="Projets par filière"
            title="Présente ton projet. Fais la différence."
            subtitle="Chaque filière présente un projet devant le public et le jury. Les meilleurs sont distingués, avec une possibilité de financement."
            align="center"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filieres.map((f, i) => (
              <div key={i} className="card p-5">
                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">{f.icon}</span>
                  <div>
                    <p className="font-heading font-semibold text-marine">{f.nom}</p>
                    <p className="mt-1 text-sm text-gris">{f.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 card p-6 md:p-8 bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="font-heading text-lg font-semibold text-marine">Distinction & financement</p>
              <p className="mt-2 text-gris max-w-2xl">Les projets les plus convaincants seront récompensés. Le règlement, le jury et les montants seront précisés par le comité.</p>
            </div>
            <Link href="/projets" className="btn btn-primary shrink-0">Voir les projets</Link>
          </div>
        </div>
      </section>

      {/* 04 Pass / Inscription */}
      <section id="inscription" className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            number="04"
            eyebrow="Pass & inscription"
            title="Réserve ta place pour la JEB 2027"
            subtitle={inscriptionConfig.note}
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {passes.map((p) => (
              <div key={p.id} className={`card p-6 flex flex-col ${p.featured ? "ring-2 ring-royal" : ""}`}>
                {p.featured && <span className="self-start mb-3 inline-flex rounded-full bg-royal px-3 py-1 text-xs font-semibold text-white">Recommandé</span>}
                <p className="font-heading text-xl font-bold text-marine">{p.name}</p>
                <p className="mt-2 font-heading text-3xl font-bold text-royal">{p.price}</p>
                {p.priceNote && <p className="text-xs text-gris mt-1">{p.priceNote}</p>}
                <p className="mt-3 text-sm text-gris">{p.description}</p>
                <ul className="mt-4 space-y-2 flex-1">
                  {p.benefits.map((b, i) => (
                    <li key={i} className="flex gap-2 text-sm text-encre">
                      <span className="text-vert-bsfe mt-0.5" aria-hidden="true">âœ“</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${p.status === "Disponible" ? "bg-menthe text-vert-biotech" : p.status === "Épuisé" ? "bg-red-50 text-signal" : "bg-ciel text-acier"}`}>
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 card p-6 md:p-8 bg-marine text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="font-heading text-xl font-bold">Comment ça marche ?</p>
              <ol className="mt-3 space-y-2 text-white/85">
                <li><span className="font-semibold text-adn">1.</span> Tu remplis le formulaire d'inscription.</li>
                <li><span className="font-semibold text-adn">2.</span> Le site génère ton message WhatsApp personnalisé.</li>
                <li><span className="font-semibold text-adn">3.</span> Tu l'envoies au numéro du comité de ton choix.</li>
              </ol>
            </div>
            <Link href="/inscription" className="btn btn-primary !bg-white !text-marine shrink-0">Je m'inscris</Link>
          </div>
        </div>
      </section>
      {/* 05 J'y serai */}
      <section id="jy-serai" className="section-pad bg-ciel overflow-hidden">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                number="05"
                eyebrow="J'y serai"
                title="Crée ton affiche. Montre que tu y seras."
                subtitle="Personnalise ton affiche officielle JEB 2027 en quelques secondes, puis partage-la sur WhatsApp et tes réseaux. C'est comme ça qu'on fait grandir la 1re édition."
              />
              <ol className="space-y-4">
                {[
                  { n: "1", t: "Importe ta photo", d: "Depuis ta galerie ou ton appareil." },
                  { n: "2", t: "Ajuste et personnalise", d: "Zoom, position, ton nom et ton rôle." },
                  { n: "3", t: "Télécharge et partage", d: "Ton affiche PNG prête pour WhatsApp et les stories." },
                ].map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-royal text-white font-heading font-bold text-sm">{s.n}</span>
                    <div>
                      <p className="font-semibold text-encre">{s.t}</p>
                      <p className="text-sm text-gris">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/jy-serai" className="btn btn-primary">Créer mon affiche</Link>
                <p className="text-xs text-gris self-center max-w-xs">100 % dans ton navigateur : ta photo n'est jamais envoyée sur un serveur.</p>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -inset-4 rounded-[32px] bg-hero-gradient opacity-10 rotate-2" aria-hidden="true" />
              <div className="relative card overflow-hidden p-5 bg-white">
                <div className="aspect-[4/5] rounded-2xl bg-hero-gradient relative overflow-hidden flex flex-col items-center justify-center text-white p-6 text-center">
                  <div className="absolute inset-0 opacity-20" aria-hidden="true" style={{backgroundImage:"radial-gradient(circle at 70% 30%, #8CC4E0 0, transparent 40%), radial-gradient(circle at 20% 80%, #3A9C55 0, transparent 35%)"}} />
                  <p className="text-xs uppercase tracking-[0.2em] text-adn font-semibold">1re édition · ENSBBA Dassa-Zoumè</p>
                  <div className="mt-5 h-40 w-40 rounded-2xl border-2 border-white/40 bg-white/10 flex items-center justify-center">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/70" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </div>
                  <p className="mt-5 font-heading text-2xl font-bold">TON NOM ICI</p>
                  <p className="text-adn text-sm mt-1">Participant(e) · JEB 2027</p>
                  <div className="mt-6 w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3">
                    <p className="font-heading font-bold text-sm uppercase tracking-wide">J'y serai !</p>
                    <p className="text-xs text-white/85 mt-1">5 & 6 février 2027 · ENSBBA Dassa-Zoumè</p>
                  </div>
                  <p className="mt-4 text-[10px] text-white/60 tracking-wide">#JEB2027 #JySerai #ENSBBA</p>
                </div>
                <p className="mt-3 text-center text-xs text-gris">Aperçu du gabarit provisoire (remplaçable par l'affiche officielle)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Comité */}
      <section id="comite" className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            number="06"
            eyebrow="Le comité"
            title="Porté par le BSFE ENSBBA"
            subtitle="Une équipe d'étudiants engagés organise la 1re édition de la JEB. La composition détaillée sera publiée progressivement."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {poles.slice(0, 4).map((p) => (
              <div key={p.nom} className="card p-5">
                <div className="h-10 w-10 rounded-full bg-ciel flex items-center justify-center text-royal mb-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <p className="font-heading font-semibold text-marine">{p.nom}</p>
                <p className="mt-1 text-sm text-gris">{p.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/comite" className="inline-flex items-center gap-2 font-semibold text-royal hover:underline underline-offset-4">
              Voir toute l'équipe
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 07 Partenaires */}
      <section id="partenaires" className="section-pad bg-marine text-white">
        <div className="container-shell">
          <SectionHeading
            number="07"
            eyebrow="Partenaires & sponsors"
            title="Associez votre marque à la 1re édition"
            subtitle={partenairesIntro.text}
            light
          />
          <div className="grid gap-6 md:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.id} className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur">
                <p className="font-heading text-xl font-bold text-white">{t.name}</p>
                <p className="mt-2 text-sm text-white/75">{t.description}</p>
                <ul className="mt-4 space-y-2">
                  {t.contreparties.slice(0, 3).map((c, i) => (
                    <li key={i} className="flex gap-2 text-sm text-white/85">
                      <span className="text-adn mt-0.5" aria-hidden="true">✓</span><span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/partenaires" className="btn btn-primary !bg-white !text-marine">Devenir partenaire</Link>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Nous écrire sur WhatsApp</a>
          </div>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-adn font-semibold uppercase tracking-wider">Ils nous soutiennent</p>
            <p className="mt-3 text-white/70">Soyez le premier partenaire à rejoindre l'aventure JEB 2027.</p>
          </div>
        </div>
      </section>

      {/* 08 Infos / FAQ */}
      <section id="infos" className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                number="08"
                eyebrow="Infos pratiques"
                title="Tout ce qu'il faut savoir"
                subtitle="Lieu, accès, hébergement et réponses aux questions les plus fréquentes."
              />
              <div className="space-y-4">
                <div className="card p-5 flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-ciel flex items-center justify-center text-royal shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-marine">Lieu</p>
                    <p className="text-sm text-gris mt-1">{site.location.schoolFull} ({site.location.school}), {site.location.city}, {site.location.country}.</p>
                  </div>
                </div>
                <div className="card p-5 flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-ciel flex items-center justify-center text-royal shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-marine">Dates & horaires</p>
                    <p className="text-sm text-gris mt-1">{site.datesLong}, dès 9 h 00 (heure du Bénin, UTC+1).</p>
                  </div>
                </div>
                <div className="card p-5 flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-ciel flex items-center justify-center text-royal shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M9 22V12h6v10"/></svg>
                  </div>
                  <div>
                    <p className="font-semibold text-marine">Accès & hébergement</p>
                    <p className="text-sm text-gris mt-1">Accès depuis Cotonou, Abomey-Calavi, Parakou, Abomey et Bohicon. Recommandations d'hébergement à venir. [À confirmer]</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Link href="/infos" className="inline-flex items-center gap-2 font-semibold text-royal hover:underline underline-offset-4">
                  Toutes les infos pratiques
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
            <div>
              <p className="font-heading font-semibold text-marine text-xl mb-4">Questions fréquentes</p>
              <div className="space-y-3">
                {faqs.slice(0, 5).map((faq, i) => (
                  <details key={i} className="faq-item card p-0 group">
                    <summary className="flex items-center justify-between gap-4 px-5 py-4 font-medium text-encre">
                      <span>{faq.question}</span>
                      <svg className="faq-chevron shrink-0 text-royal transition-transform" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                    </summary>
                    <div className="px-5 pb-5 text-sm text-gris leading-relaxed border-t border-trait pt-4">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
              <div className="mt-5">
                <Link href="/infos#faq" className="inline-flex items-center gap-2 font-semibold text-royal hover:underline underline-offset-4">
                  Voir toutes les questions
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09 Galerie */}
      <section id="galerie" className="section-pad bg-ciel">
        <div className="container-shell">
          <SectionHeading
            number="09"
            eyebrow="Galerie & actus"
            title="Les moments qui feront la JEB"
            subtitle="La galerie s'enrichira avec les photos, les affiches et les souvenirs de cette 1re édition — et des suivantes."
            align="center"
          />
          <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
            {[
              { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40.jpeg", alt: "Affiche JEB 2027 — La marraine" },
              { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40 (1).jpeg", alt: "Affiche JEB 2027 — Teaser Nous vous annonçons" },
              { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.40 (2).jpeg", alt: "Affiche JEB 2027 — Les activités" },
              { src: "/affiches/WhatsApp Image 2026-12-18 at 14.10.52.jpeg", alt: "Affiche JEB 2027 — Appel aux sponsors et partenaires" },
            ].map((img, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-trait bg-white shadow-soft">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/galerie" className="btn btn-secondary">Voir la galerie</Link>
          </div>
        </div>
      </section>

      {/* Contact teaser */}
      <section id="contact" className="section-pad bg-white">
        <div className="container-shell">
          <div className="card p-8 md:p-10 bg-ciel border-ciel flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-3 font-heading text-2xl md:text-3xl font-bold text-marine">Une question ? Le comité te répond.</h2>
              <p className="mt-2 text-gris">Inscription, partenariat, programme, presse : écris-nous sur WhatsApp.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">WhatsApp</a>
              <Link href="/contact" className="btn btn-secondary">Page contact</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-20 md:py-28 text-white" style={{ background: "var(--degrade-hero)" }}>
        <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" style={{backgroundImage:"radial-gradient(circle at 20% 30%, #8CC4E0 0, transparent 35%), radial-gradient(circle at 80% 70%, #3A9C55 0, transparent 30%)"}} />
        <div className="container-shell relative text-center">
          <p className="eyebrow !text-adn justify-center">5 & 6 février 2027 · ENSBBA Dassa-Zoumè</p>
          <h2 className="mt-5 font-heading text-[36px] md:text-[60px] font-bold leading-tight">
            On y va ? <span className="text-adn">J'y serai.</span>
          </h2>
          <p className="mt-5 mx-auto max-w-2xl text-white/85 text-lg">
            Rejoins la première Journée des Étudiants Biotechnologues. Inscris-toi, crée ton affiche et fais passer le mot.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/inscription" className="btn btn-primary !bg-white !text-marine hover:!bg-ciel">Je m'inscris</Link>
            <Link href="/jy-serai" className="btn btn-ghost">Créer mon affiche</Link>
          </div>
        </div>
      </section>
    </>
  );
}


