import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-apple)", "system-ui", "sans-serif"],
      },

      colors: {
        // Fundos - tons de cinza muito claros (claro)
        background: "#FAFAFA",
        surface: "#FFFFFF",
        surface-light: "#F2F2F7",
        surface-lighter: "#E5E5EA",

        // Texto - preto quase absoluto
        text: {
          primary: "#0D0D0D",
          secondary: "#323232",
          tertiary: "#636366",
          quaternary: "#98989F",
        },

        // Acento Apple Blue
        accent: {
          DEFAULT: "#007AFF",
          light: "#5AC8FA",
          dark: "#0055D4",
        },

        // Semânticos - sucesso, erro, warning, info
        success: {
          DEFAULT: "#34C759",
          // vibrante para estados
        },
        error: {
          DEFAULT: "#FF3B30",
        },
        warning: {
          DEFAULT: "#FF9500",
        },
        info: {
          DEFAULT: "#5AC8FA",
        },

        // Progresso / Destaque secundário
        secondaryAccent: {
          DEFAULT: "#5856D6", // violeta Apple
          light: "#AF52DE",
        },

        // Markdown de fundo subtis para elementos destacados
        markdown: {
          code: "#E2E8F0",
          blockquote: "#F5F5F5",
        },

        // Grid para elementos
        grid: {
          border: "#E5E5EA",
          background: "#F9F9F9",
          sectionBackground: "#F5F5F7",
        },

        // Dark mode preview (será ativado via classe)
        dark: {
          background: "#000000",
          surface: "#1C1C1E",
          surfaceLight: "#2C2C2E",
          text: {
            primary: "#FFFFFF",
            secondary: "#EBEBF5",
          },
        },
      },

      spacing: {
        // Escala de 4px em 4px
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '10': '40px',
        '12': '48px',
        '14': '56px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
        '28': '112px',
        '32': '128px',
        '40': '160px',
        '48': '192px',
      },

      borderRadius: {
        // Consistentes de em 8px
        'default': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '28px',
        'full': '9999px',
      },

      boxShadow: {
        // Minimalistas e sutis
        sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
        md: '0 4px 12px rgba(0, 0, 0, 0.08)',
        lg: '0 10px 40px rgba(0, 0, 0, 0.12)',
        xl: '0 20px 60px rgba(0, 0, 0, 0.15)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },

      fontSize: {
        // Scale coerente baseada em 17px
        'xs': '13px',
        'sm': '15px',
        'base': '17px',
        'lg': '19px',
        'xl': '22px',
        '2xl': '28px',
        '3xl': '36px',
        '4xl': '48px',
        '5xl': '64px',
      },

      fontFamily: {
        sans: ["var(--font-apple)", "system-ui", "sans-serif"],
      },

      backgroundImage: {
        // Gradients sutis Apple
        'apple-gradient': 'linear-gradient(180deg, rgba(250,250,250,1) 0%, rgba(245,245,247,1) 100%)',
        'hero-gradient': 'radial-gradient(circle at 50% 50%, rgba(0,122,255,0.03) 0%, rgba(0,0,0,0) 60%)',
        'section-gradient': 'linear-gradient(180deg, rgba(247,247,247,1) 0%, rgba(250,250,250,1) 100%)',
      },

      transitionTimingFunction: {
        // Apple spring-ish curves
        'apple': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'apple-out': 'cubic-bezier(0.4, 0, 1, 1)',
        'apple-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      animation: {
        // Animações fluidas
        'fade-in': 'fadeIn 500ms ease-out',
        'slide-up': 'slideUp 400ms ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;