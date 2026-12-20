export const partenairesIntro = {
  headline: "+700 participants attendus",
  text:
    "La JEB 2027 réunit étudiants, enseignants, chercheurs et professionnels autour de la biotechnologie à l'ENSBBA de Dassa-Zoumè. Associez votre marque à la première édition d'un rendez-vous scientifique jeune, ambitieux et ancré au Bénin.",
};

export type PartenaireTier = {
  id: string;
  name: string;
  description: string;
  apport: string[];
  contreparties: string[];
};

export const tiers: PartenaireTier[] = [
  {
    id: "financier",
    name: "Partenaire financier",
    description:
      "Soutenez le budget de l'événement (logistique, prix, supports, accueil).",
    apport: [
      "Prise en charge d'un poste budgétaire [À confirmer]",
      "Contribution aux prix ou au financement des projets [À confirmer]",
    ],
    contreparties: [
      "Logo sur les supports de communication [À confirmer : niveau]",
      "Mention lors des cérémonies d'ouverture et de clôture",
      "Espace / stand sur place [À confirmer]",
      "Présence dans le kit média et les publications",
    ],
  },
  {
    id: "technique",
    name: "Partenaire technique",
    description:
      "Apportez du matériel, des services, un lieu ou une expertise utile à la JEB.",
    apport: [
      "Matériel, service, logistique ou expertise",
      "Support technique avant ou pendant l'événement",
    ],
    contreparties: [
      "Logo sur les supports dédiés",
      "Mention officielle comme partenaire technique",
      "Visibilité sur le site et les réseaux de la JEB",
    ],
  },
  {
    id: "media",
    name: "Partenaire média",
    description:
      "Donnez de l'écho à la 1re édition auprès du grand public et des communautés étudiantes.",
    apport: [
      "Couverture média (radio, web, presse, influence)",
      "Relais des annonces officielles",
    ],
    contreparties: [
      "Mention comme média partenaire officiel",
      "Accès aux informations et visuels du kit média",
      "Accréditation sur place [À confirmer]",
    ],
  },
];

export const dossierPartenariat = {
  available: false, // passer à true quand le PDF est déposé dans /public/docs/
  href: "/docs/dossier-partenariat-jeb2027.pdf",
  label: "Télécharger le dossier de partenariat (PDF)",
};
