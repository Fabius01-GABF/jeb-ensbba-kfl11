import type { MetadataRoute } from "next";

const base = "https://jeb2027.example.org"; // À CONFIRMER : domaine officiel
const paths = [
  "",
  "/a-propos",
  "/programme",
  "/marraine",
  "/projets",
  "/inscription",
  "/jy-serai",
  "/comite",
  "/partenaires",
  "/infos",
  "/galerie",
  "/contact",
  "/medias",
  "/mentions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.7,
  }));
}
