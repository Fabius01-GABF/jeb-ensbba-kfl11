import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: "#1423D6",
        marine: "#1E3A6B",
        acier: "#2A6FA0",
        adn: "#8CC4E0",
        "vert-bsfe": "#139B1B",
        "vert-biotech": "#3A9C55",
        menthe: "#E6F5EA",
        ciel: "#EAF2FB",
        encre: "#0B1220",
        gris: "#5B6472",
        trait: "#D5DEE8",
        signal: "#D62B2B",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(30,58,107,.12)",
      },
      borderRadius: {
        card: "16px",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg,#1E3A6B 0%,#1423D6 100%)",
        "living-gradient": "linear-gradient(90deg,#3A9C55,#139B1B)",
      },
    },
  },
  plugins: [],
};
export default config;
