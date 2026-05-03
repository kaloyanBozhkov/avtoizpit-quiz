import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        surface: '#0f0f0f',
        card: '#1a1a1a',
        border: '#2a2a2a',
        accent: '#22c55e',
        'accent-dim': '#16a34a',
        'accent-muted': '#14532d',
        xp: '#fbbf24',
        muted: '#6b7280',
        'text-primary': '#ffffff',
        'text-secondary': '#9ca3af',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
