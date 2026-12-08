import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Seasons brand palette
        'seasons-maroon': '#3C1012',
        'seasons-green': '#1E3B2F',
        'seasons-navy': '#1A2744',
        'seasons-cream': '#F0E8DB',
        'seasons-gold': '#C8963C',
        'seasons-crimson': '#8B1A1A',
        'seasons-offwhite': '#F5EDD5',
        'seasons-dark': '#1A1008',
        // keep existing im-* for compatibility (restored to canonical dark values)
        'im-black': '#0d0d0d',
        'im-gold': '#c8a96e',
        'im-cream': '#f5f5f5',
        'im-deep': '#1a1a1a',
        'im-dark': '#f5f3ef',
        'im-green': '#2d4a3e',
        'im-text-dark': '#111111',
        'im-text-light': '#111111',
        'im-muted': '#888888',
        'im-text-muted': '#aaaaaa',
        'im-border': '#e5e7eb',
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
        serif: ['var(--font-baskerville)', 'Libre Baskerville', 'Georgia', 'serif'],
        mono: ['var(--font-courier)', 'Courier Prime', 'Courier New', 'monospace'],
      },
      letterSpacing: {
        'widest-2': '0.15em',
        'widest-3': '0.2em',
      },
      maxWidth: {
        'content': '1280px',
      },
    },
  },
  plugins: [],
}
export default config
