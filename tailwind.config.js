/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        winDark: {
          bg: '#1e2640',
          card: 'rgba(30, 41, 59, 0.7)',
          accent: '#0078d4',
          accentHover: '#0086f0',
          border: 'rgba(255, 255, 255, 0.08)',
          text: '#f3f4f6',
        },
        winLight: {
          bg: '#f3f3f3',
          card: 'rgba(255, 255, 255, 0.7)',
          accent: '#0078d4',
          accentHover: '#1885f2',
          border: 'rgba(0, 0, 0, 0.08)',
          text: '#1f2937',
        }
      },
      fontFamily: {
        segoe: ['"Segoe UI"', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'win': '0 8px 32px 0 rgba(0, 0, 0, 0.24)',
        'win-active': '0 12px 40px 0 rgba(0, 0, 0, 0.36)',
        'taskbar': '0 -2px 10px 0 rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-out': 'fadeOut 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.1, 0.9, 0.2, 1) forwards',
        'slide-down': 'slideDown 0.3s cubic-bezier(0.1, 0.9, 0.2, 1) forwards',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.1, 0.9, 0.2, 1) forwards',
        'scale-out': 'scaleOut 0.15s cubic-bezier(0.1, 0.9, 0.2, 1) forwards',
        'slide-up-lock': 'slideUpLock 0.8s cubic-bezier(0.85, 0, 0.15, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%) opacity-0', opacity: '0' },
          '100%': { transform: 'translateY(0) opacity-1', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(0) opacity-1', opacity: '1' },
          '100%': { transform: 'translateY(100%) opacity-0', opacity: '0' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        scaleOut: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0.95)', opacity: '0' },
        },
        slideUpLock: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
