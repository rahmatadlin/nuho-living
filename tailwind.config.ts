import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nuho: {
          black: "#000000",
          ink: "#434343",
          muted: "#545454",
          brown: "#8B817A",
          gray: "#F0F0F0",
          border: "#F5F5F5",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["48px", { lineHeight: "56px", letterSpacing: "-0.96px" }],
        "h1-mobile": ["40px", { lineHeight: "46px", letterSpacing: "-0.64px" }],
        h2: ["40px", { lineHeight: "56px", letterSpacing: "-0.8px" }],
        "h2-mobile": ["32px", { lineHeight: "40px", letterSpacing: "-0.58px" }],
        h3: ["32px", { lineHeight: "40px", letterSpacing: "-0.66px" }],
        "h3-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.52px" }],
        h4: ["24px", { lineHeight: "32px", letterSpacing: "-0.58px" }],
        "h4-mobile": ["22px", { lineHeight: "32px", letterSpacing: "-0.58px" }],
        body: ["16px", { lineHeight: "24px", letterSpacing: "0px" }],
        tab: ["24px", { lineHeight: "1", letterSpacing: "0px" }],
        caption: ["16px", { lineHeight: "24px", letterSpacing: "0px" }],
      },
      borderRadius: {
        "card": "16px",
        "section": "20px",
        "btn": "8px",
      },
      maxWidth: {
        page: "1440px",
      },
      spacing: {
        "section-pad": "40px",
        "section-pad-mobile": "16px",
      },
    },
  },
  plugins: [],
};

export default config;
