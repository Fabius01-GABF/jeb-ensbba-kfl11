export type JySeraiTemplate =
  | {
      id: string;
      type: "canvas";
      label: string;
      enabled: boolean;
    }
  | {
      id: string;
      type: "image";
      label: string;
      enabled: boolean;
      src: string;
      photo: { x: number; y: number; w: number; h: number; radius: number };
      name: {
        x: number;
        y: number;
        maxWidth: number;
        font: string;
        color: string;
        align: "left" | "center" | "right";
      };
      role: { x: number; y: number; font: string; color: string; align?: "left" | "center" | "right" };
    };

export const jySeraiConfig = {
  formats: [
    { id: "square", label: "Carré", width: 1080, height: 1080, hint: "Feed & WhatsApp" },
    { id: "story", label: "Vertical", width: 1080, height: 1920, hint: "Story & statut" },
  ] as const,
  maxNameLength: 40,
  hashtags: "#JEB2027 #JySerai #ENSBBA #Biotechnologie",
  templates: [
    { id: "provisoire", type: "canvas", label: "Officiel (provisoire)", enabled: true },
    {
      id: "officielle",
      type: "image",
      label: "Affiche officielle",
      enabled: false,
      src: "/templates/jyserai-officielle.png",
      photo: { x: 140, y: 260, w: 800, h: 800, radius: 40 },
      name: {
        x: 540,
        y: 1180,
        maxWidth: 900,
        font: "700 64px Poppins",
        color: "#FFFFFF",
        align: "center",
      },
      role: { x: 540, y: 1250, font: "500 32px Inter", color: "#8CC4E0", align: "center" },
    },
  ] as JySeraiTemplate[],
};
