/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        display: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#0B0A09',
        'ink-panel': '#100E0C',
        'ink-raised': '#16130F',
        'ink-inset': '#1A1713',
        'ink-deep': '#080706',
        paper: '#F7F5F0',
        bone: '#D8D2C6',
        amber: {
          400: '#FF7A45',
          500: '#FF5A1F',
          600: '#C2410C',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
