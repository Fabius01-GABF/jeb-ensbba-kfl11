# JEB 2027 — Site officiel

Site de la **Journée des Étudiants Biotechnologues** (JEB), 1re édition — **5 & 6 février 2027**, ENSBBA, Dassa-Zoumè (Bénin). Organisé par le **BSFE ENSBBA**.

> ⚠️ Ce projet est une version de travail. Tous les contenus marqués `[À confirmer]` ou `[À compléter]` doivent être validés par le comité avant publication. **Aucune date obsolète (29 & 30 janvier) ne doit être publiée.**

## Stack

- Next.js 14 (App Router) · TypeScript · Tailwind CSS
- Déployable sur Vercel
- Contenus centralisés dans `src/content/`
- Données d'inscription/contact : **aucun stockage serveur**. Les formulaires génèrent un message pré-rempli envoyé via WhatsApp.

## Démarrage

```powershell
npm install
npm run dev
```

Ouvrir `http://localhost:3000`.

Build de production :

```powershell
npm run build
npm start
```

## Arborescence

```
src/
  app/
    page.tsx                 # Accueil long (sections 01 → 09 + CTA final)
    a-propos/ programme/ marraine/ projets/ inscription/
    jy-serai/ comite/ partenaires/ infos/ galerie/ contact/
    medias/ mentions/
    sitemap.ts  robots.ts
  components/                # Header, Footer, Hero, Countdown, bannière, barre flottante…
  content/                   # Toutes les données éditoriales (à modifier ici)
    site.ts                  # Dates, lieu, WhatsApp, SEO, organisation
    navigation.ts
    programme.ts
    inscription.ts           # Formules + paramètres (entrée gratuite, tee-shirt)
    partenaires.ts           # 3 formules, dossier PDF (available: false)
    faq.ts                   # 10 questions
    comite.ts marraine.ts projets.ts
    jyserai.config.ts        # Gabarits du générateur d'affiche
  lib/whatsapp.ts            # Construction des liens wa.me
public/
  logos/                     # ensbba_logo.png, bsfe_ensbba.png
  affiches/                  # Affiches officielles fournies
  templates/                 # Affiche officielle J'y serai (à déposer plus tard)
  docs/                      # dossier-partenariat-jeb2027.pdf (à déposer plus tard)
```

## Modification des contenus

Modifier uniquement les fichiers dans `src/content/`.

### Informations générales

`src/content/site.ts` : nom, slogan, dates, lieu, numéros WhatsApp, e-mail, réseaux, SEO, cible du compte à rebours (UTC).

### Inscription / paiement

Conformément à la décision du comité : **aucun paiement sur le site**.

- `src/app/inscription/InscriptionForm.tsx` collecte les informations.
- Le bouton génère un message WhatsApp structuré (nom, établissement, formule, tee-shirt, hébergement, note).
- Deux boutons permettent d'envoyer au choix :
  - `+229 01 92 85 34 50`
  - `+229 01 44 76 37 27`
- Le visiteur garde la main : le site ouvre WhatsApp avec le message pré-rempli, il appuie sur Envoyer.
- Aucune donnée n'est stockée côté serveur.

Le même mécanisme est utilisé sur `/partenaires` (`PartenaireForm.tsx`) et `/contact`.

### Générateur « J'y serai »

- Page : `/jy-serai`
- 100 % navigateur (canvas HTML), aucune photo envoyée au serveur.
- Import + compression (2000 px max), zoom, déplacement, rotation, nom (40 caractères max), rôle, formats 1080×1080 et 1080×1920, aperçu direct, téléchargement PNG, partage natif/WhatsApp.
- Gabarit provisoire dessiné en canvas.
- Pour activer l'affiche officielle :
  1. Déposer `jyserai-officielle.png` dans `public/templates/`.
  2. Dans `src/content/jyserai.config.ts`, passer `enabled: true` sur le gabarit `officielle` et ajuster les coordonnées `photo`, `name`, `role`.
  3. Désactiver le gabarit `provisoire`.

### Partenaires

- `src/content/partenaires.ts` pilote les 3 formules.
- Le dossier PDF est désactivé tant que `available: false`. Déposer le PDF dans `public/docs/dossier-partenariat-jeb2027.pdf`, puis passer `available: true`.

## SEO / déploiement

- Avant publication, remplacer `https://jeb2027.example.org` dans :
  - `src/app/layout.tsx` (`metadataBase`)
  - `src/app/sitemap.ts`
  - `src/app/robots.ts`
- Métadonnées Open Graph et données structurées `Event` déjà en place.
- Ajouter l'image Open Graph 1200×630 dans `public/` puis la référencer dans `layout.tsx` quand elle sera validée.

## Points à confirmer par le comité

Voir la section « Points à confirmer » dans le document de référence. En résumé :

- Nom complet et titre exact de la marraine, biographie, citation, accord photo.
- Horaires détaillés, salles, intervenants, cérémonies.
- Liste officielle des filières.
- Entrée gratuite ou payante, tarifs, tee-shirt (oui/non, tailles, prix, retrait).
- Adresse exacte / itinéraire, hébergement et restauration.
- Réseaux sociaux officiels, e-mail officiel, domaine officiel.
- Dossier de partenariat (PDF), montants et contreparties exactes.
- Mentions légales complètes.
- Affiche officielle « J'y serai ».

## Notes techniques

- Police : Poppins (titres) + Inter (texte), via `next/font/google` avec `font-display: swap`.
- Palette strictement issue des logos (variables CSS dans `globals.css` et `tailwind.config.ts`).
- Accessibilité : skip link, focus visible, cibles tactiles ≥ 44 px, `prefers-reduced-motion`, alternatives textuelles, FAQ en `<details>`.
- Mobile first (cible 360 px), barre d'action flottante sur mobile.

# jeb-ensbba-kfl11
