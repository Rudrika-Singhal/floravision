import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base background greens (sampled from the Figma export)
        forest: {
          950: "#11160E", // deepest background
          900: "#161F12", // page background
          800: "#1C2717", // section alt background
          700: "#26331E", // card surface
          600: "#2F4024", // card surface hover / lighter
        },
        gold: {
          DEFAULT: "#C7A857", // muted olive-gold bracket accent
          dim: "#A38F4E",
        },
        leaf: {
          DEFAULT: "#7BC142", // bright green accent (O2 section bracket)
          light: "#9FE070",
        },
        cream: "#F3F1E7", // off-white heading/body text
        sand: "#C9CDB9", // secondary muted text
      },
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        script: ["var(--font-caveat)", "cursive"],
      },
      borderRadius: {
        blob: "40px",
      },
      boxShadow: {
        card: "0 20px 50px -20px rgba(0, 0, 0, 0.6)",
        soft: "0 10px 30px -10px rgba(0, 0, 0, 0.45)",
      },
      maxWidth: {
        container: "1400px",
      },
    },
  },
  plugins: [],
};
export default config;
