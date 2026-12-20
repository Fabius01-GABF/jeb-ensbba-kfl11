"use client";

import { useMemo, useState } from "react";
import { site } from "@/content/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function PartenaireForm() {
  const [f, setF] = useState({
    organisation: "",
    nom: "",
    email: "",
    whatsapp: "",
    formule: "Partenaire financier",
    apport: "",
    message: "",
  });
  const [touched, setTouched] = useState(false);
  const set = (k: keyof typeof f, v: string) => setF((s) => ({ ...s, [k]: v }));

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!f.organisation.trim()) e.organisation = "Le nom de l'organisation est requis.";
    if (!f.nom.trim()) e.nom = "Votre nom est requis.";
    if (!f.email.trim()) e.email = "L'e-mail est requis.";
    if (!f.whatsapp.trim()) e.whatsapp = "Le numéro WhatsApp est requis.";
    return e;
  }, [f]);
  const valid = Object.keys(errors).length === 0;

  const message = useMemo(() => {
    return [
      "Bonjour Comité JEB 2027,",
      "",
      "Nous souhaitons échanger au sujet d'un partenariat pour la Journée des Étudiants Biotechnologues (5 & 6 février 2027, ENSBBA Dassa-Zoumè).",
      "",
      "— ORGANISATION —",
      `Organisation : ${f.organisation}`,
      `Nom du contact : ${f.nom}`,
      `E-mail : ${f.email}`,
      `WhatsApp : ${f.whatsapp}`,
      "",
      "— PARTENARIAT —",
      `Formule envisagée : ${f.formule}`,
      f.apport ? `Apport proposé : ${f.apport}` : null,
      f.message ? `\nMessage : ${f.message}` : null,
      "",
      "Merci de nous transmettre le dossier de partenariat et les prochaines étapes.",
    ].filter((x) => x !== null).join("\n");
  }, [f]);

  return (
    <form
      className="card p-6 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setTouched(true);
        if (valid) document.getElementById("partenaire-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      noValidate
    >
      <h2 className="font-heading text-2xl font-bold text-marine">Formulaire de contact partenaire</h2>
      <p className="mt-2 text-sm text-gris">Veuillez nous indiquer vos coordonnées professionnelles.</p>

      <div className="mt-6 space-y-5">
        <div>
          <label className="label" htmlFor="p-org">Organisation *</label>
          <input className="input" id="p-org" value={f.organisation} onChange={(e) => set("organisation", e.target.value)} placeholder="Nom de votre structure" required />
          {touched && errors.organisation && <p className="helper text-signal">{errors.organisation}</p>}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="p-nom">Nom du contact *</label>
            <input className="input" id="p-nom" value={f.nom} onChange={(e) => set("nom", e.target.value)} placeholder="Prénom et nom" required />
            {touched && errors.nom && <p className="helper text-signal">{errors.nom}</p>}
          </div>
          <div>
            <label className="label" htmlFor="p-wa">WhatsApp professionnel *</label>
            <input className="input" id="p-wa" type="tel" value={f.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="+229 ..." required />
            {touched && errors.whatsapp && <p className="helper text-signal">{errors.whatsapp}</p>}
          </div>
        </div>
        <div>
          <label className="label" htmlFor="p-email">E-mail professionnel *</label>
          <input className="input" id="p-email" type="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="contact@organisation.bj" required />
          {touched && errors.email && <p className="helper text-signal">{errors.email}</p>}
        </div>
        <div>
          <label className="label" htmlFor="p-formule">Formule envisagée</label>
          <select className="input" id="p-formule" value={f.formule} onChange={(e) => set("formule", e.target.value)}>
            <option>Partenaire financier</option>
            <option>Partenaire technique</option>
            <option>Partenaire média</option>
            <option>Autre / à discuter</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="p-apport">Apport proposé (optionnel)</label>
          <textarea className="input min-h-[90px]" id="p-apport" value={f.apport} onChange={(e) => set("apport", e.target.value)} placeholder="Matériel, service, budget, couverture média..." />
        </div>
        <div>
          <label className="label" htmlFor="p-message">Message (optionnel)</label>
          <textarea className="input min-h-[90px]" id="p-message" value={f.message} onChange={(e) => set("message", e.target.value)} placeholder="Votre question ou précision" />
        </div>
        <button type="submit" className="btn btn-primary !w-full sm:!w-auto">Générer mon message WhatsApp</button>
        {touched && !valid && <p className="text-sm text-signal">Merci de compléter les champs obligatoires.</p>}
      </div>

      {touched && valid && (
        <div id="partenaire-preview" className="mt-8 border-t border-trait pt-6">
          <p className="font-heading font-semibold text-marine text-lg">Votre message est prêt</p>
          <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-ciel border border-trait p-4 text-sm text-encre font-body leading-relaxed">{message}</pre>
          <div className="mt-4 flex flex-wrap gap-3">
            {site.contacts.whatsapp.map((w) => (
              <a key={w.number} href={buildWhatsAppLink(w.number, message)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                Envoyer au {w.display}
              </a>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
