/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        surface: '#0E0F11',
        muted: '#141516',
        primary: '#3B82F6',
        'primary-contrast': '#FFFFFF',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        text: '#E5E7EB',
        'text-muted': '#9CA3AF',
        border: '#1F2A44',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.2)',
        'md': '0 6px 16px rgba(0,0,0,0.25)',
        'lg': '0 12px 28px rgba(0,0,0,0.3)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto'],
      },
      fontSize: {
        'h1': '28px',
        'h2': '22px',
        'h3': '18px',
        'body': '14px',
        'small': '12px',
      },
      fontWeight: {
        'regular': 400,
        'medium': 500,
        'semibold': 600,
      },
    },
  },
  plugins: [],
}
