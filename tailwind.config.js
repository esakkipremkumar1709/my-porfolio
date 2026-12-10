/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgPrimary: '#1f242d',
        bgSecondary: '#323946',
        mainAccent: '#0ef',
        textColor: '#ffffff',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        cyanGlow: '0 0 15px rgba(0, 238, 255, 0.6)',
        cyanGlowStrong: '0 0 1rem #0ef',
        cyanGlowHeavy: '0 0 25px #0ef',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-24px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(0, 238, 255, 0.4)' },
          '50%': { boxShadow: '0 0 25px rgba(0, 238, 255, 0.9)' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
