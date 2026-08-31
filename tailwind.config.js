/* ============================================================
   Portfolio-OS — Tailwind Config (loaded before Tailwind CDN)
   Author: Ademola Sunday Taiwo
   ============================================================ */

tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        winDark: {
          bg:          '#1e2640',
          card:        'rgba(30, 41, 59, 0.7)',
          accent:      '#0078d4',
          accentHover: '#0086f0',
          border:      'rgba(255, 255, 255, 0.08)',
          text:        '#f3f4f6',
        },
        winLight: {
          bg:          '#f3f3f3',
          card:        'rgba(255, 255, 255, 0.7)',
          accent:      '#0078d4',
          accentHover: '#1885f2',
          border:      'rgba(0, 0, 0, 0.08)',
          text:        '#1f2937',
        }
      },
      fontFamily: {
        segoe: ['"Segoe UI"', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'win':        '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        'win-active': '0 16px 48px 0 rgba(0, 0, 0, 0.45)',
        'taskbar':    '0 -2px 10px 0 rgba(0, 0, 0, 0.2)',
      }
    }
  }
};
