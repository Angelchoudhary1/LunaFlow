/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Soft Pink Theme Palette
        rose: {
          50: '#fff5f7',
          100: '#ffebe6',
          200: '#ffccd4',
          300: '#ffa3b5',
          400: '#ff6b8b',
          500: '#ff4070',
          600: '#e61f55',
          700: '#c00f3e',
        },
        // Calm Lavender Theme Palette
        lavender: {
          50: '#f6f5ff',
          100: '#edeaff',
          200: '#dbd6ff',
          300: '#bab1ff',
          400: '#9483ff',
          500: '#7357ff',
          600: '#5a3ae6',
          700: '#462bbf',
        },
        // Cozy Night Theme Palette
        night: {
          900: '#0b0816',
          800: '#141026',
          700: '#1f1a3a',
          600: '#2b244d',
          500: '#383063',
          400: '#4f4582',
        },
        // Cute Pastel Theme Palette
        pastel: {
          peach: '#ffe5d9',
          cream: '#faf9f6',
          mint: '#e8f0fe',
          yellow: '#fef5d1',
          sky: '#d8f3dc',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        'wave': 'wave 2s infinite ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(8deg)' },
        }
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(255, 182, 193, 0.2)',
        'premium-lavender': '0 10px 30px -10px rgba(186, 177, 255, 0.25)',
        'premium-night': '0 10px 30px -5px rgba(0, 0, 0, 0.5)',
        'premium-glow': '0 0 20px 0px rgba(255, 107, 139, 0.15)',
        'premium-inner': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.8)',
      }
    },
  },
  plugins: [],
}
