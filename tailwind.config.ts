import type { Config } from "tailwindcss";

/** The films' palette: a night frame, off-white words, one gold key word. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#07080b",
        ink: "#f5f3ee",
        body: "#bdbac3",
        quiet: "#8f8c98",
        hair: "rgb(255 255 255 / 0.13)",
        gold: "#ffc857",
        trace: "#45e68c",
      },
      maxWidth: { page: "78rem", wall: "100rem" },
    },
  },
};

export default config;
