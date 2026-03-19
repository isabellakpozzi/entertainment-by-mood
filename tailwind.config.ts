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
        midnight: {
          50: '#f0f0ff',
          100: '#e5e5ff',
          200: '#cdccff',
          300: '#b0adff',
          400: '#9284fc',
          500: '#7c5ef8',
          600: '#6b3eed',
          700: '#5b2ed1',
          800: '#4c27aa',
          900: '#3f2287',
          950: '#261459',
        },
        warm: {
          50: '#fff8f0',
          100: '#ffeedd',
          200: '#ffd9b8',
          300: '#ffbf87',
          400: '#ff9a4d',
          500: '#ff7d27',
          600: '#f0620d',
          700: '#c74c0d',
          800: '#9e3e13',
          900: '#7f3513',
          950: '#451807',
        },
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
export default config
