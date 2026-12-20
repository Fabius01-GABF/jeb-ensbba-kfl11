export const site = {
  name: "JEB 2027",
  fullName: "Journée des Étudiants Biotechnologues",
  edition: "1re édition",
  slogan: "Ensemble pour la science et l'excellence",
  datesDisplay: "5 & 6 février 2027",
  datesLong: "Vendredi 5 et samedi 6 février 2027",
  startTimeDisplay: "Dès 9 h 00",
  // 2027-02-05 09:00:00 in Africa/Porto-Novo (UTC+1) = 08:00:00Z
  countdownTargetISO: "2027-02-05T08:00:00Z",
  timezone: "Africa/Porto-Novo",
  location: {
    school: "ENSBBA",
    schoolFull:
      "École Nationale Supérieure des Biosciences et Biotechnologies Appliquées",
    city: "Dassa-Zoumè",
    country: "Bénin",
    display: "ENSBBA, Dassa-Zoumè (Bénin)",
  },
  organizer: "BSFE ENSBBA",
  audience: "+700 participants attendus",
  contacts: {
    whatsapp: [
      {
        label: "WhatsApp 1",
        number: "+2290192853450",
        display: "+229 01 92 85 34 50",
      },
      {
        label: "WhatsApp 2",
        number: "+2290144763727",
        display: "+229 01 44 76 37 27",
      },
    ],
    // À CONFIRMER
    email: "[À compléter : adresse e-mail officielle]",
  },
  socials: {
    // À CONFIRMER
    facebook: "",
    instagram: "",
    linkedin: "",
  },
  seo: {
    title:
      "JEB 2027 — Journée des Étudiants Biotechnologues · ENSBBA Dassa-Zoumè",
    description:
      "La 1re Journée des Étudiants Biotechnologues (JEB) se tient les 5 & 6 février 2027 à l'ENSBBA de Dassa-Zoumè. Programme, inscription, affiche « J'y serai » et partenariats.",
  },
};

export type Site = typeof site;
