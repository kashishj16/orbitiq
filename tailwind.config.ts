import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F8FA",
        surface: "#FFFFFF",
        line: "#E2E5EA",
        ink: "#14181F",
        graphite: "#5B6472",
        muted: "#8A93A3",
        accent: {
          DEFAULT: "#2453FF",
          soft: "#EAEFFF",
        },
        status: {
          healthy: "#1A8754",
          "healthy-soft": "#E7F5EC",
          warning: "#C77700",
          "warning-soft": "#FCF1E1",
          critical: "#D6293E",
          "critical-soft": "#FBE7E9",
          scheduled: "#2453FF",
          "scheduled-soft": "#EAEFFF",
          maintenance: "#7C3AED",
          "maintenance-soft": "#F2EBFE",
          offline: "#8A93A3",
          "offline-soft": "#EEF0F3",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(20, 24, 31, 0.04), 0 1px 6px -2px rgba(20, 24, 31, 0.06)",
      },
      borderRadius: {
        md: "8px",
        lg: "10px",
      },
    },
  },
  plugins: [],
};

export default config;
