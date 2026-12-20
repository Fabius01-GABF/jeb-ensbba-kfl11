import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://jeb2027.example.org/sitemap.xml", // À CONFIRMER : domaine officiel
  };
}
