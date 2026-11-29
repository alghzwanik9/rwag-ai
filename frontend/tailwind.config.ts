import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface": "#0E1015",
        "surface-dim": "#090B0F",
        "surface-bright": "#141821",
        "surface-container-lowest": "#0B0D12",
        "surface-container-low": "#141821",
        "surface-container": "#1A1F2B",
        "surface-container-high": "#222836",
        "surface-container-highest": "#2A3142",
        "on-surface": "#F5F7FA",
        "on-surface-variant": "#98A1B0",
        "inverse-surface": "#F5F7FA",
        "inverse-on-surface": "#0E1015",
        "outline": "#3A4254",
        "outline-variant": "#232936",
        "surface-tint": "#E8C488",
        "primary": "#E8C488",
        "on-primary": "#0E1015",
        "primary-container": "#141821",
        "on-primary-container": "#98A1B0",
        "inverse-primary": "#A48E74",
        "secondary": "#E8C488",
        "on-secondary": "#0E1015",
        "secondary-container": "rgba(232, 196, 136, 0.14)",
        "on-secondary-container": "#E8C488",
        "tertiary": "#1A1F2B",
        "on-tertiary": "#F5F7FA",
        "tertiary-container": "#090B0F",
        "on-tertiary-container": "#98A1B0",
        "error": "#F87171",
        "on-error": "#0E1015",
        "error-container": "rgba(248, 113, 113, 0.15)",
        "on-error-container": "#FCA5A5",
        "background": "#0E1015",
        "on-background": "#F5F7FA",
        "primary-fixed": "#e5e2e1",
        "primary-fixed-dim": "#c8c6c5",
        "on-primary-fixed": "#1b1b1c",
        "on-primary-fixed-variant": "#474746",
        "secondary-fixed": "#d4e3ff",
        "secondary-fixed-dim": "#a4c9ff",
        "on-secondary-fixed": "#001c39",
        "on-secondary-fixed-variant": "#004883",
        "tertiary-fixed": "#e0e3e6",
        "tertiary-fixed-dim": "#c4c7ca",
        "on-tertiary-fixed": "#191c1e",
        "on-tertiary-fixed-variant": "#44474a",

        // ── Narrative landing ("architectural drawing") ────────────────────
        // Flat tokens for the scroll-driven 3D landing page. `slate` overrides
        // Tailwind's default slate scale — verified unused in this codebase.
        "ink": "#0A1220",    // base background
        "night": "#12203A",  // surfaces and cards
        "brass": "#C79A4B",  // brand accent — wireframes, figures, CTA
        "sand": "#E8DCC8",   // wood and beige materials
        "chalk": "#F7F4EE",  // primary text
        "slate": "#7C8CA5",  // secondary text and labels

        // ── Rwaq Landing ("Spatial Luxury") ────────────────────────────────
        // Dark, tactile palette used exclusively by the public marketing
        // surface. The authenticated app keeps the light "Atelier" tokens
        // above, so these are namespaced to avoid any collision.
        rwaq: {
          "slate": "#0E1015",        // Deep Slate — page canvas
          "slate-deep": "#090B0F",   // Footer / recessed wells
          "surface": "#141821",      // Raised panels
          "elevated": "#1A1F2B",     // Cards on panels
          "sand": "#A48E74",         // Warm Sand — secondary accent
          "gold": "#E8C488",         // Muted Champagne Gold — primary accent
          "gold-dim": "#8A7452",     // Gold at rest (borders, inactive)
          "ink": "#F5F7FA",          // Text primary
          "ink-muted": "#98A1B0",    // Text secondary
          "ink-faint": "#5C6675",    // Text tertiary / captions
          "line": "#232936",         // Hairline dividers
          "live": "#6FCF97"          // Live/health status only
        }
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem",
        // The tokens above intentionally shrink `rounded-full` to 0.75rem for
        // the app shell, so the landing page uses `rounded-pill` for true pills.
        "pill": "9999px"
      },
      spacing: {
        "sidebar-width": "280px",
        "stack-md": "16px",
        "stack-lg": "24px",
        "container-padding": "32px",
        "toolbar-width": "64px",
        "gutter": "24px",
        "stack-sm": "8px",
        "toolbar-height": "64px"
      },
      fontFamily: {
        // Narrative landing: Kufi headings / Plex Sans Arabic body / Plex Mono
        // numerals. Variables are set by next/font in app/layout.tsx.
        "kufi": ["var(--font-kufi)", "sans-serif"],
        "plex-arabic": ["var(--font-plex-arabic)", "sans-serif"],
        "plex-mono": ["var(--font-plex-mono)", "monospace"],
        // Landing page typography: Arabic display/body vs. Latin tech labels.
        "tajawal": ["Tajawal", "IBM Plex Sans", "sans-serif"],
        "outfit": ["Outfit", "Inter", "sans-serif"],
        "tech": ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        "body-md": ["IBM Plex Sans", "sans-serif"],
        "label-md": ["IBM Plex Sans", "sans-serif"],
        "label-sm": ["IBM Plex Sans", "sans-serif"],
        "body-lg": ["IBM Plex Sans", "sans-serif"],
        "headline-md": ["IBM Plex Sans", "sans-serif"],
        "headline-lg": ["IBM Plex Sans", "sans-serif"],
        "display-lg": ["IBM Plex Sans", "sans-serif"]
      },
      fontSize: {
        "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "label-md": ["14px", {"lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "500"}],
        "label-sm": ["12px", {"lineHeight": "1.2", "fontWeight": "600"}],
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "headline-md": ["24px", {"lineHeight": "1.4", "fontWeight": "500"}],
        "headline-lg": ["32px", {"lineHeight": "1.3", "fontWeight": "600"}],
        "display-lg": ["48px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "600"}]
      }
    },
  },
  plugins: [
    forms,
    containerQueries
  ],
};
export default config;
