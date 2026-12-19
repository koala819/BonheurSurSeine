import type { Config } from 'tailwindcss'

const { heroui } = require('@heroui/react')
const config = {
  darkMode: ['class'],
  content: [
    './components/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx,mdx}',
    './src/app/**/*.{ts,tsx,mdx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  prefix: '',
  theme: {
    // container: {
    //   center: true,
    //   padding: '2rem',
    //   screens: {
    //     '2xl': '1400px',
    //   },
    // },
    extend: {
      colors: {
        'bg-light': '#003366',
        'nav-light': '#508cb1',
        'bg-dark': '#121212',
        'nav-dark': '#0c2d47',
        'text-link': '#fbbf24',
        'text-light': '#1f2937',
        'text-dark': '#e5e7eb',
        brown: {
          50: '#f7f3ef',
          100: '#ede4da',
          200: '#d9c8b6',
          300: '#c0a58a',
          400: '#a48263',
          500: '#876549',
          600: '#6e513a',
          700: '#563f2e',
          800: '#3f2f24',
          900: '#2b2019',
          950: '#1a130f',
        },
        olive: {
          50: '#f4f6ee',
          100: '#e5ecd3',
          200: '#cfd9ad',
          300: '#b7c59a',
          400: '#9eae7e',
          500: '#889764',
          600: '#6f7c4f',
          700: '#57603e',
          800: '#3f4a2c',
          900: '#2c341e',
          950: '#11130d',
        },
        taupe: {
          50: '#f5f4f2',
          100: '#e7e4df',
          200: '#d1ccc3',
          300: '#b8b0a3',
          400: '#9f9589',
          500: '#877d70',
          600: '#6f665b',
          700: '#585148',
          800: '#3f3a34',
          900: '#2b2622',
        },
        mauve: {
          50: '#f7f5f7',
          100: '#efeaf0',
          200: '#dfd6e1',
          300: '#c7b8c9',
          400: '#a58fa8',
          500: '#7f6782',
          600: '#624f65',
          700: '#4c3d4f',
          800: '#352b37',
          900: '#241d25',
          950: '#141015',
        },
        mist: {
          50: '#f3f5f6',
          100: '#e6eaec',
          200: '#cfd6d9',
          300: '#b3bec3',
          400: '#8a989e',
          500: '#64747a',
          600: '#4b585d',
          700: '#394347',
          800: '#272f32',
          900: '#1b2022',
          950: '#0f1214',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      darkMode: 'class',
    },
  },
  plugins: [require('tailwindcss-animate'), heroui()],
} satisfies Config

export default config
