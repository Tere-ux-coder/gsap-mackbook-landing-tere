/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: "#2997FF",
        gray: "#86868b",
        zinc: "#101010",
      },
      // 💡 Your premium AirPods studio shadow rule stays safely here!
      backgroundImage: {
        'radial-shadow': 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(255,255,255,0) 70%)',
      },
    },
  },
  plugins: [],
}