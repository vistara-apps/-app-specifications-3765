/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(24, 95%, 53%)',
          hover: 'hsl(24, 95%, 48%)',
        },
        accent: {
          DEFAULT: 'hsl(142, 76%, 36%)',
          hover: 'hsl(142, 76%, 31%)',
        },
        live: 'hsl(0, 100%, 50%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 84%, 60%)',
        text: {
          DEFAULT: 'hsl(0, 0%, 13%)',
          muted: 'hsl(0, 0%, 45%)',
        },
        bg: {
          DEFAULT: 'hsl(0, 0%, 100%)',
          secondary: 'hsl(0, 0%, 98%)',
        },
        surface: {
          DEFAULT: 'hsl(0, 0%, 100%)',
          glass: 'hsla(0, 0%, 100%, 0.7)',
        },
        border: 'hsl(0, 0%, 90%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'button': '0 1px 2px hsla(0, 0%, 0%, 0.05)',
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.08)',
        'card-hover': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'modal': '0 16px 48px hsla(0, 0%, 0%, 0.16)',
      },
      animation: {
        'pulse-live': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}