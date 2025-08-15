/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mfblue: "#1F4AA8",
        mfdark: "#1F2937",
        mflight: "#F3F4F6",
        mftext: "#111827",
        mforange: "#F59E0B"
      },
      boxShadow: { smooth: "0 10px 30px rgba(0,0,0,0.25)" },
    },
  },
  plugins: [],
}
