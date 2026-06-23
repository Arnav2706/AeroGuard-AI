/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "secondary-container": "#00cbe6",
              "on-secondary": "#00363e",
              "error-container": "#93000a",
              "surface-container": "#1e2024",
              "primary-fixed": "#c9e6ff",
              "secondary-fixed-dim": "#2fd9f4",
              "on-tertiary-fixed-variant": "#2f2ebe",
              "on-secondary-container": "#00515d",
              "on-tertiary": "#1000a9",
              "inverse-surface": "#e2e2e8",
              "tertiary-fixed": "#e1e0ff",
              "on-secondary-fixed-variant": "#004e5a",
              "outline": "#88929b",
              "secondary": "#5de6ff",
              "surface-tint": "#89ceff",
              "primary": "#89ceff",
              "outline-variant": "#3e4850",
              "primary-fixed-dim": "#89ceff",
              "surface-variant": "#333539",
              "surface-bright": "#37393e",
              "on-primary-fixed": "#001e2f",
              "on-error-container": "#ffdad6",
              "on-background": "#e2e2e8",
              "on-primary-container": "#003751",
              "inverse-on-surface": "#2f3035",
              "surface-container-highest": "#333539",
              "surface-container-lowest": "#0c0e12",
              "surface-dim": "#111318",
              "error": "#ffb4ab",
              "surface-container-high": "#282a2e",
              "surface-container-low": "#1a1c20",
              "surface": "#111318",
              "on-primary": "#00344d",
              "inverse-primary": "#006591",
              "tertiary-container": "#8d90ff",
              "on-tertiary-container": "#1407ad",
              "secondary-fixed": "#a2eeff",
              "on-surface": "#e2e2e8",
              "on-secondary-fixed": "#001f25",
              "tertiary-fixed-dim": "#c0c1ff",
              "on-surface-variant": "#bec8d2",
              "on-primary-fixed-variant": "#004c6e",
              "on-tertiary-fixed": "#07006c",
              "on-error": "#690005",
              "background": "#111318",
              "primary-container": "#0ea5e9",
              "tertiary": "#c0c1ff"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "unit": "4px",
              "gutter": "16px",
              "container-padding": "24px",
              "command-bar-height": "64px",
              "sidebar-width": "280px"
      },
      "fontFamily": {
              "headline-lg-mobile": ["Geist"],
              "label-caps": ["JetBrains Mono"],
              "body-md": ["Inter"],
              "headline-lg": ["Geist"],
              "data-mono": ["JetBrains Mono"],
              "display-lg": ["Geist"]
      },
      "fontSize": {
              "headline-lg-mobile": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
              "label-caps": ["11px", { "lineHeight": "16px", "letterSpacing": "0.1em", "fontWeight": "700" }],
              "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
              "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
              "data-mono": ["14px", { "lineHeight": "20px", "letterSpacing": "0.02em", "fontWeight": "500" }],
              "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }]
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
