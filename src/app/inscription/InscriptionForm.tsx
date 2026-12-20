"use client";

import { useMemo, useState } from "react";
import { site } from "@/content/site";
import { passes, niveaux, statuts, tailles } from "@/content/inscription";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type FormState = {
  prenom: string;
  nom: string;
  whatsapp: string;
  email: string;
  etablissement: string;
  filiere: string;
  niveau: string;
  statut: string;
  formule: string;
  teeShirt: string;
  taille: string;
  hebergement: string;
  message: string;
  consent: boolean;
};

const initial: FormState = {
  prenom: "",
  nom: "",
  whatsapp: "",
  email: "",
  etablissement: "",
  filiere: "",
  niveau: "",
  statut: "Étudiant(e)",
  formule: "Pass Participant",
  teeShirt: "Non",
  taille: "",
  hebergement: "Non",
  message: "",
  consent: false,
};

export function InscriptionForm() {
  const [f, setF] = useState<FormState>(initial);
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setF((s) => ({ ...s, [k]: v }));

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!f.prenom.trim()) e.prenom = "Le prénom est requis.";
    if (!f.nom.trim()) e.nom = "Le nom est requis.";
    if (!f.whatsapp.trim()) e.whatsapp = "Le numéro WhatsApp est requis.";
    if (!f.etablissement.trim()) e.etablissement = "L'établissement est requis.";
    if (!f.formule.trim()) e.formule = "Choisis une formule.";
    if (f.teeShirt === "Oui" && !f.taille) e.taille = "Choisis une taille.";
    if (!f.consent) e.consent = "Merci de confirmer ton accord.";
    return e;
  }, [f]);

  const valid = Object.keys(errors).length === 0;

  const message = useMemo(() => {
    const lines = [
      "Bonjour Comité JEB 2027,",
      "",
      "Je souhaite m'inscrire à la Journée des Étudiants Biotechnologues (JEB 2027) — 5 & 6 février 2027, ENSBBA Dassa-Zoumè.",
      "",
      "— INFORMATIONS —",
      `Nom & prénoms : ${f.prenom} ${f.nom}`.trim(),
      `WhatsApp : ${f.whatsapp}`,
      f.email ? `E-mail : ${f.email}` : null,
      `Établissement : ${f.etablissement}`,
      f.filiere ? `Filière / domaine : ${f.filiere}` : null,
      f.niveau ? `Niveau : ${f.niveau}` : null,
      `Statut : ${f.statut}`,
      "",
      "— FORMULE —",
      `Formule souhaitée : ${f.formule}`,
      `Tee-shirt JEB : ${f.teeShirt}${f.teeShirt === "Oui" && f.taille ? ` (taille ${f.taille})` : ""}`,
      `Besoin d'hébergement : ${f.hebergement}`,
      f.message ? `\nNote : ${f.message}` : null,
      "",
      "Merci de bien vouloir confirmer mon inscription.",
    ].filter((x) => x !== null);
    return lines.join("\n");
  }, [f]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    // scroll to preview
    document.getElementById("wa-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const showPreview = touched && valid;

  return (
    <div className="card p-6 md:p-8">
      <h2 className="font-heading text-2xl font-bold text-marine">Formulaire d'inscription</h2>
      <p className="mt-2 text-sm text-gris">
        Les champs marqués * sont obligatoires. Le message WhatsApp sera généré automatiquement.
      </p>

      <form className="mt-6 space-y-5" onSubmit={handleGenerate} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="prenom">Prénom *</label>
            <input className="input" id="prenom" name="prenom" autoComplete="given-name" value={f.prenom} onChange={(e) => set("prenom", e.target.value)} placeholder="Ex. Aïcha" required />
            {touched && errors.prenom && <p className="helper text-signal">{errors.prenom}</p>}
          </div>
          <div>
            <label className="label" htmlFor="nom">Nom *</label>
            <input className="input" id="nom" name="nom" autoComplete="family-name" value={f.nom} onChange={(e) => set("nom", e.target.value)} placeholder="Ex. HOUNKPATIN" required />
            {touched && errors.nom && <p className="helper text-signal">{errors.nom}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="whatsapp">Ton numéro WhatsApp *</label>
            <input className="input" id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" value={f.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="Ex. +229 01 90 00 00 00" required />
            {touched && errors.whatsapp && <p className="helper text-signal">{errors.whatsapp}</p>}
          </div>
          <div>
            <label className="label" htmlFor="email">E-mail (optionnel)</label>
            <input className="input" id="email" name="email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="ton@email.com" />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="etablissement">Établissement / structure *</label>
          <input className="input" id="etablissement" name="etablissement" value={f.etablissement} onChange={(e) => set("etablissement", e.target.value)} placeholder="Ex. ENSBBA, UAC, ..." required />
          {touched && errors.etablissement && <p className="helper text-signal">{errors.etablissement}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="filiere">Filière / domaine</label>
            <input className="input" id="filiere" name="filiere" value={f.filiere} onChange={(e) => set("filiere", e.target.value)} placeholder="Ex. Biotechnologie, ... [À compléter]" />
          </div>
          <div>
            <label className="label" htmlFor="niveau">Niveau</label>
            <select className="input" id="niveau" name="niveau" value={f.niveau} onChange={(e) => set("niveau", e.target.value)}>
              <option value="">Sélectionner</option>
              {niveaux.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="statut">Statut</label>
            <select className="input" id="statut" name="statut" value={f.statut} onChange={(e) => set("statut", e.target.value)}>
              {statuts.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="formule">Formule souhaitée *</label>
            <select className="input" id="formule" name="formule" value={f.formule} onChange={(e) => set("formule", e.target.value)}>
              {passes.map((p) => <option key={p.id} value={p.name}>{p.name} — {p.price}</option>)}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="teeShirt">Tee-shirt JEB (optionnel)</label>
            <select className="input" id="teeShirt" name="teeShirt" value={f.teeShirt} onChange={(e) => set("teeShirt", e.target.value)}>
              <option value="Non">Non</option>
              <option value="Oui">Oui, je suis intéressé(e)</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="taille">Taille du tee-shirt {f.teeShirt === "Oui" ? "*" : ""}</label>
            <select className="input" id="taille" name="taille" value={f.taille} onChange={(e) => set("taille", e.target.value)} disabled={f.teeShirt !== "Oui"}>
              <option value="">Sélectionner</option>
              {tailles.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {touched && errors.taille && <p className="helper text-signal">{errors.taille}</p>}
          </div>
        </div>

        <div>
          <label className="label" htmlFor="hebergement">Besoin d'hébergement ?</label>
          <select className="input" id="hebergement" name="hebergement" value={f.hebergement} onChange={(e) => set("hebergement", e.target.value)}>
            <option value="Non">Non</option>
            <option value="Oui">Oui</option>
            <option value="À préciser">À préciser</option>
          </select>
        </div>

        <div>
          <label className="label" htmlFor="message">Note / question (optionnel)</label>
          <textarea className="input min-h-[100px]" id="message" name="message" value={f.message} onChange={(e) => set("message", e.target.value)} placeholder="Une question, une précision..." />
        </div>

        <label className="flex items-start gap-3 text-sm text-gris">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-royal" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
          <span>J'accepte que les informations saisies servent à générer mon message WhatsApp d'inscription à la JEB 2027. Aucune donnée n'est stockée sur ce site. *</span>
        </label>
        {touched && errors.consent && <p className="helper text-signal">{errors.consent}</p>}

        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Générer mon message WhatsApp
        </button>
        {touched && !valid && (
          <p className="text-sm text-signal">Merci de compléter les champs obligatoires.</p>
        )}
      </form>

      {showPreview && (
        <div id="wa-preview" className="mt-8 border-t border-trait pt-6">
          <p className="font-heading font-semibold text-marine text-lg">Ton message est prêt</p>
          <p className="mt-1 text-sm text-gris">Vérifie-le, puis envoie-le au numéro du comité de ton choix.</p>
          <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-ciel border border-trait p-4 text-sm text-encre font-body leading-relaxed">
            {message}
          </pre>
          <div className="mt-4 flex flex-wrap gap-3">
            {site.contacts.whatsapp.map((w) => (
              <a
                key={w.number}
                href={buildWhatsAppLink(w.number, message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Envoyer au {w.display}
              </a>
            ))}
            <button type="button" onClick={copy} className="btn btn-secondary">
              {copied ? "Message copié ✓" : "Copier le message"}
            </button>
          </div>
          <p className="mt-4 text-xs text-gris">
            Le bouton ouvrira WhatsApp (application ou web) avec ton message déjà rédigé. Il te restera à appuyer sur « Envoyer ».
          </p>
        </div>
      )}
    </div>
  );
}
