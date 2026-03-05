import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F0D060",
          dark: "#B8960C",
          champagne: "#F7E7CE",
          muted: "#C9A84C",
        },
        glass: {
          DEFAULT: "rgba(255,255,255,0.05)",
          border: "rgba(255,255,255,0.10)",
          hover: "rgba(255,255,255,0.08)",
          strong: "rgba(255,255,255,0.12)",
        },
        obsidian: {
          DEFAULT: "#000000",
          soft: "#0A0A0A",
          card: "#0D0D0D",
          elevated: "#141414",
          surface: "#1A1A1A",
        },
      },
      fontFamily: {
        heading: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display": ["2.5rem", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "heading-xl": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "heading-lg": ["1.5rem", { lineHeight: "1.3" }],
        "heading": ["1.25rem", { lineHeight: "1.4" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body": ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        "caption": ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.05em" }],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #F0D060 50%, #C9A84C 100%)",
        "gold-shimmer": "linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)",
        "glass-gradient": "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
        "dark-gradient": "linear-gradient(180deg, #000000 0%, #0A0A0A 100%)",
        "card-gradient": "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%)",
        "match-gradient": "radial-gradient(ellipse at center, rgba(212,175,55,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        "gold": "0 0 20px rgba(212,175,55,0.3), 0 0 40px rgba(212,175,55,0.1)",
        "gold-sm": "0 0 10px rgba(212,175,55,0.25)",
        "gold-lg": "0 0 40px rgba(212,175,55,0.4), 0 0 80px rgba(212,175,55,0.15)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        "glass-sm": "0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)",
        "card": "0 20px 60px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.4)",
        "floating": "0 30px 80px rgba(0,0,0,0.8), 0 10px 30px rgba(0,0,0,0.5)",
      },
      backdropBlur: {
        "xs": "4px",
        "glass": "16px",
        "heavy": "32px",
      },
      borderRadius: {
        "glass": "16px",
        "card": "24px",
        "pill": "9999px",
      },
      animation: {
        "shimmer": "shimmer 2.5s linear infinite",
        "gold-pulse": "goldPulse 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "particle-burst": "particleBurst 1s ease-out forwards",
        "ring-glow": "ringGlow 2s ease-in-out infinite",
        "slide-up": "slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fadeIn 0.4s ease-out",
        "scale-in": "scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "typing": "typing 1.2s ease-in-out infinite",
        "skeleton": "skeleton 1.5s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        goldPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212,175,55,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(212,175,55,0.6), 0 0 60px rgba(212,175,55,0.2)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        particleBurst: {
          "0%": { transform: "scale(0)", opacity: "1" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
        ringGlow: {
          "0%, 100%": { boxShadow: "0 0 0 3px rgba(212,175,55,0.4)" },
          "50%": { boxShadow: "0 0 0 6px rgba(212,175,55,0.2), 0 0 30px rgba(212,175,55,0.3)" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        typing: {
          "0%, 80%, 100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-8px)" },
        },
        skeleton: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth": "cubic-bezier(0.16, 1, 0.3, 1)",
        "luxury": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
    },
  },
  plugins: [],
};
export default config;
