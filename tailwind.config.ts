import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "var(--ground)",
        ink: "var(--ink)",
        body: "var(--body)",
        quiet: "var(--quiet)",
        hair: "var(--hair)",
        stress: "var(--stress)",
        stage: "var(--stage)",
      },
      maxWidth: { page: "72rem", text: "38rem" },
    },
  },
};

export default config;
