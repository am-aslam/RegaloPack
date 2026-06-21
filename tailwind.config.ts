import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "var(--navy)",
        gold: "var(--gold)",
        cream: "var(--cream)",
        rose: "var(--rose)",
        taupe: "var(--taupe)",
        regaloBg: "var(--bg)",
        bgAlt: "var(--bg-alt)",
      },
      fontFamily: {
        stix: ["var(--font-stix)", "serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9A96E 0%, #E4D5D3 50%, #C9A96E 100%)",
        "gold-shimmer": "linear-gradient(90deg, rgba(201, 169, 110, 0) 0%, rgba(228, 213, 211, 0.8) 50%, rgba(201, 169, 110, 0) 100%)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
