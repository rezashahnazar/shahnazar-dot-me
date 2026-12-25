import type { Config } from "tailwindcss";

/** Every colour comes from the ground it stands on: night or paper. See globals.css. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "var(--night)",
        ink: "var(--ink)",
        body: "var(--body)",
        quiet: "var(--quiet)",
        hair: "var(--hair)",
        gold: "var(--gold)",
      },
      maxWidth: { page: "78rem", wall: "120rem" },
    },
  },
};

export default config;
