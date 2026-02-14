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
        // Deep Space Theme - Primary Palette
        background: {
          DEFAULT: "hsl(var(--background))",
          void: "#000000",
          dark: "#0D0D0D",
          obsidian: "#0B0C10",
          charcoal: "#1F2833",
        },
        foreground: "hsl(var(--foreground))",
        
        // Primary Accent - Cosmic Purple
        cosmic: {
          purple: "#6A0DAD",
          violet: "#4B0082",
          deep: "#3D0066",
        },
        
        // Secondary Accent - Stellar Blue
        stellar: {
          blue: "#4169E1",
          cyan: "#00CED1",
          electric: "#0080FF",
        },
        
        // Tertiary Accent - Supernova Gold
        supernova: {
          gold: "#FFD700",
          amber: "#FFC107",
          light: "#FFE066",
        },
        
        // Chart/Graph Colors
        nebula: {
          blue: "#1E90FF",
          green: "#00FF7F",
          purple: "#8A2BE2",
          pink: "#FF1493",
        },
        
        // Text Colors
        ghost: {
          white: "#F8F8FF",
          light: "#E8E8F0",
        },
        charcoal: {
          cosmic: "#36454F",
          slate: "#45567D",
        },
        
        // shadcn/ui compatible colors
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Cinzel", "serif"],
        mono: ["JetBrains Mono", "monospace"],
        devanagari: ["Noto Sans Devanagari", "sans-serif"],
      },
      fontSize: {
        "h1": ["2.25rem", { lineHeight: "2.5rem", letterSpacing: "-0.025em", fontWeight: "700" }],
        "h2": ["1.75rem", { lineHeight: "2rem", fontWeight: "600" }],
        "h3": ["1.25rem", { lineHeight: "1.75rem", fontWeight: "600" }],
        "body": ["1rem", { lineHeight: "1.6" }],
        "caption": ["0.875rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        "data": ["0.875rem", { lineHeight: "1.25rem" }],
      },
      backgroundImage: {
        "gradient-header": "linear-gradient(135deg, #0B0C10 0%, #1F2833 50%, #45567D 100%)",
        "gradient-cosmic": "linear-gradient(135deg, #6A0DAD 0%, #4B0082 100%)",
        "gradient-stellar": "linear-gradient(135deg, #4169E1 0%, #00CED1 100%)",
        "gradient-radial": "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
        "star-field": "radial-gradient(2px 2px at 20px 30px, #F8F8FF, transparent), radial-gradient(2px 2px at 40px 70px, #F8F8FF, transparent), radial-gradient(1px 1px at 90px 40px, #F8F8FF, transparent), radial-gradient(2px 2px at 160px 120px, #F8F8FF, transparent)",
      },
      boxShadow: {
        "glow-purple": "0 0 20px rgba(106, 13, 173, 0.5)",
        "glow-blue": "0 0 20px rgba(65, 105, 225, 0.5)",
        "glow-gold": "0 0 20px rgba(255, 215, 0, 0.5)",
        "card-hover": "0 8px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(106, 13, 173, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        "slide-up": "slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "star-twinkle": "starTwinkle 3s ease-in-out infinite",
        "orbit": "orbit 20s linear infinite",
        "shooting-star": "shootingStar 1s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(106, 13, 173, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(106, 13, 173, 0.6)" },
        },
        starTwinkle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        shootingStar: {
          "0%": { transform: "translateX(-100%) translateY(-100%)", opacity: "1" },
          "100%": { transform: "translateX(200vw) translateY(200vh)", opacity: "0" },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backdropBlur: {
        glass: "12px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
