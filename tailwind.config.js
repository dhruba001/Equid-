/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Fintech Theme Palette
        primary: {
          DEFAULT: '#1E3A8A', // Deep Trust Blue
          dark: '#3B82F6',    // Vibrant Blue for dark mode
        },
        background: {
          DEFAULT: '#F8FAFC', // Crisp Slate-50 web background
          dark: '#030712',    // True Black / Deep void for OLED
        },
        surface: {
          DEFAULT: '#FFFFFF', // Clean White cards
          dark: '#111827',    // Elevated Gray for dark mode cards
        },
        text: {
          DEFAULT: '#0F172A', // Slate-900
          dark: '#F1F5F9',    // Slate-100
          muted: '#64748B',   // Slate-500
        },
        success: '#10B981',   // Emerald Green (For Incomes/Positive Balances)
        danger: '#EF4444',    // Red (For Owed Expenses)
      }
    },
  },
  plugins: [],
}
