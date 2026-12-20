export type PassItem = {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  benefits: string[];
  status: "Disponible" | "Bientôt" | "Épuisé";
  featured?: boolean;
};

export const inscriptionConfig = {
  // Pas de paiement en ligne : le formulaire génère un message WhatsApp.
  mode: "whatsapp" as const,
  entreeGratuite: true, // À CONFIRMER : si l'entrée est payante, passer à false et renseigner les prix
  teeShirtDisponible: true, // À CONFIRMER
  note:
    "L'inscription se fait via WhatsApp : remplis le formulaire, puis envoie le message généré à l'un des numéros du comité. Aucun paiement n'est effectué sur le site.",
};

export const passes: PassItem[] = [
  {
    id: "participant",
    name: "Pass Participant",
    price: "Gratuit",
    priceNote: "[À confirmer : entrée gratuite ou payante]",
    description: "Pour vivre la JEB 2027 en tant que participant.",
    benefits: [
      "Accès aux 2 jours de la JEB",
      "Panel, projets et conférences",
      "Certificat de participation [À confirmer]",
    ],
    status: "Disponible",
    featured: true,
  },
  {
    id: "projet",
    name: "Pass Présentateur de projet",
    price: "Gratuit",
    priceNote: "[À confirmer]",
    description: "Pour les étudiants qui présentent un projet par filière.",
    benefits: [
      "Accès aux 2 jours",
      "Présentation devant le jury",
      "Éligibilité à la distinction et au financement",
    ],
    status: "Disponible",
  },
  {
    id: "tee-shirt",
    name: "Tee-shirt JEB 2027",
    price: "[À confirmer : prix]",
    priceNote: "Optionnel — tailles et point de retrait à confirmer",
    description: "Repars avec le souvenir officiel de la 1re édition.",
    benefits: [
      "Tee-shirt officiel JEB 2027",
      "Tailles : S, M, L, XL, XXL [À confirmer]",
      "Retrait sur place [À confirmer]",
    ],
    status: "Bientôt",
  },
];

export const niveaux = ["Licence 1", "Licence 2", "Licence 3", "Master 1", "Master 2", "Doctorat", "Autre"];
export const statuts = ["Étudiant(e)", "Enseignant(e)", "Invité(e)", "Professionnel(le)", "Partenaire"];
export const tailles = ["S", "M", "L", "XL", "XXL"];
