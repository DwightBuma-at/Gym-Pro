/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Professional SaaS palette
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        navy: {
          50: '#f0f4f8',
          900: '#0a0e27',
        },
        teal: {
          400: '#14b8a6',
          500: '#0d9488',
          600: '#0f766e',
        },
      },
      boxShadow: {
        // 3D Effects
        '3xl': '0 20px 40px -15px rgba(0, 0, 0, 0.3)',
        '4xl': '0 25px 50px -20px rgba(0, 0, 0, 0.4)',
        'glow': '0 0 30px rgba(20, 184, 166, 0.2)',
        'glow-blue': '0 0 30px rgba(59, 130, 246, 0.2)',
      },
      backdropFilter: {
        'none': 'none',
        'blur': 'blur(10px)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(20, 184, 166, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(20, 184, 166, 0.4)' },
        },
      },
    },
  },
  plugins: [],
}
