/** Thème repris de la maquette : voir agent/design.md */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#6C3BEA", dark: "#5527CC", soft: "#EEE8FE" },
        ink: "#1D1B2C",
        muted: "#6E6A85",
        surface: "#F4F2FA",
        line: "#E6E2F3",
        success: { DEFAULT: "#2FA36B", soft: "#E7F6EE" },
        danger: { DEFAULT: "#E5484D", soft: "#FDECEC" },
        night: "#2A2140",
      },
      fontFamily: {
        inter: ["Inter_400Regular"],
        "inter-medium": ["Inter_500Medium"],
        "inter-semibold": ["Inter_600SemiBold"],
        "inter-bold": ["Inter_700Bold"],
      },
    },
  },
  plugins: [],
};
