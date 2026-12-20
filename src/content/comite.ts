export type Membre = {
  nom: string;
  role: string;
  contact?: string;
  photo?: string;
};

export type Pole = {
  nom: string;
  description: string;
  membres: Membre[];
};

export const comiteIntro =
  "La JEB 2027 est portée par le Bureau des Étudiants (BSFE) de l'ENSBBA. La composition détaillée du comité sera publiée au fur et à mesure de sa validation.";

export const poles: Pole[] = [
  {
    nom: "Présidence",
    description: "Pilotage général de la 1re édition de la JEB.",
    membres: [{ nom: "[À compléter]", role: "Président(e) du comité" }],
  },
  {
    nom: "Coordination",
    description: "Coordination des pôles et suivi des actions.",
    membres: [{ nom: "[À compléter]", role: "Coordonnateur / Coordonnatrice" }],
  },
  {
    nom: "Programme & Scientifique",
    description: "Contenu académique, panels, intervenants et projets.",
    membres: [{ nom: "[À compléter]", role: "Responsable programme" }],
  },
  {
    nom: "Communication & Graphisme",
    description: "Visuels, réseaux sociaux, relations médias.",
    membres: [{ nom: "[À compléter]", role: "Responsable communication" }],
  },
  {
    nom: "Partenariats",
    description: "Sponsors, partenaires techniques et médias.",
    membres: [{ nom: "[À compléter]", role: "Responsable partenariats" }],
  },
  {
    nom: "Logistique",
    description: "Lieu, accueil, matériel, organisation pratique.",
    membres: [{ nom: "[À compléter]", role: "Responsable logistique" }],
  },
  {
    nom: "Finances",
    description: "Budget, inscriptions et suivi des dépenses.",
    membres: [{ nom: "[À compléter]", role: "Responsable finances" }],
  },
];
