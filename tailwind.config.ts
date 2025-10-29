import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 10%, 8%)',
        accent: 'hsl(43, 96%, 60%)',
        success: 'hsl(120, 60%, 40%)',
        danger: 'hsl(0, 70%, 50%)',
      }
    },
  },
  plugins: [],
}
export default config
