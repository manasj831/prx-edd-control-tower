import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 18px 50px rgba(15, 23, 42, 0.08)",
      },
      colors: {
        ink: "#111827",
        muted: "#6B7280",
        shell: "#F7F7F5",
        card: "#FFFFFF",
        amberline: "#F5C542",
        danger: "#EF4444",
        success: "#10B981",
        warning: "#F59E0B",
        slateblue: "#4F46E5",
      },
    },
  },
  plugins: [],
};
export default config;
