import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JySeraiStudio } from "./JySeraiStudio";

export const metadata: Metadata = {
  title: "J'y serai — Mon affiche JEB 2027",
  description:
    "Crée ton affiche personnalisée « J'y serai » pour la JEB 2027 avec ta photo, puis partage-la sur WhatsApp. Tout se fait dans ton navigateur.",
};

export default function JySeraiPage() {
  return (
    <>
      <PageHero
        eyebrow="05 — J'y serai"
        title="Crée ton affiche JEB 2027"
        description="Montre que tu y seras. Ajoute ta photo, ton nom et ton rôle, puis télécharge ton affiche prête à partager."
      />
      <JySeraiStudio />
    </>
  );
}
