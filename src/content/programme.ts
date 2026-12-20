export type ProgrammeItem = {
  time: string; // "09:00" or "À confirmer"
  title: string;
  description: string;
  location: string;
  speaker: string;
  tag: "Panel" | "Projets" | "Cérémonie" | "Histoire" | "Financement" | "Autre";
};

export type ProgrammeDay = {
  id: string;
  label: string;
  date: string;
  items: ProgrammeItem[];
};

export const programmeNote =
  "Le programme détaillé (horaires et intervenants) sera bientôt annoncé par le comité. Les grands temps ci-dessous sont confirmés.";

export const programmeDays: ProgrammeDay[] = [
  {
    id: "jour-1",
    label: "Jour 1",
    date: "Vendredi 5 février 2027",
    items: [
      {
        time: "09:00",
        title: "Cérémonie d'ouverture",
        description:
          "Lancement officiel de la 1re Journée des Étudiants Biotechnologues à l'ENSBBA.",
        location: "[À confirmer : salle / amphithéâtre]",
        speaker: "[À confirmer]",
        tag: "Cérémonie",
      },
      {
        time: "À confirmer",
        title: "Présentation de l'historique de l'école",
        description:
          "Retour sur l'histoire et les grandes étapes de l'ENSBBA.",
        location: "[À confirmer]",
        speaker: "[À confirmer]",
        tag: "Histoire",
      },
      {
        time: "À confirmer",
        title: "Panel (échange)",
        description:
          "Échange entre intervenants et étudiants autour des enjeux de la biotechnologie.",
        location: "[À confirmer]",
        speaker: "[À confirmer : thème et intervenants]",
        tag: "Panel",
      },
    ],
  },
  {
    id: "jour-2",
    label: "Jour 2",
    date: "Samedi 6 février 2027",
    items: [
      {
        time: "À confirmer",
        title: "Présentation de projets par filière",
        description:
          "Les étudiants présentent leurs projets par filière, devant le jury et le public.",
        location: "[À confirmer]",
        speaker: "Étudiants ENSBBA",
        tag: "Projets",
      },
      {
        time: "À confirmer",
        title: "Financement et distinction",
        description:
          "Mise en lumière des meilleurs projets, avec possibilité de financement et de distinction.",
        location: "[À confirmer]",
        speaker: "[À confirmer : jury / financeurs]",
        tag: "Financement",
      },
      {
        time: "À confirmer",
        title: "Cérémonie de clôture",
        description:
          "Clôture de la 1re édition de la JEB et remise des distinctions.",
        location: "[À confirmer]",
        speaker: "[À confirmer]",
        tag: "Cérémonie",
      },
    ],
  },
];
