/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0D0B08",
        ink: "#E8DFCE",
        muted: "#8A7F6E",
        border: "#3A2F22",
        card: "#1A1511",
        saffron: "#E8934A",
        alpha: "#F5B947",
        red: "#D63A2F",
        green: "#6FA867",
        blue: "#6B8FB0",
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        devanagari: ['"Tiro Devanagari Hindi"', 'serif'],
      },
    },
  },
  plugins: [],
}
