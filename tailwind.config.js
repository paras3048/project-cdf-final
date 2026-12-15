export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope Variable"', "Manrope", "system-ui", "sans-serif"],
      },
      colors: {
        paper: "#f8f8f6",
        ink: { DEFAULT: "#0d2433", soft: "#41576a", mute: "#6b7d8c" },
        leaf: { DEFAULT: "#8bc21f", deep: "#5f8d00", tint: "#eef6dc" },
        sky: { DEFAULT: "#318bc1", deep: "#1f6b99", tint: "#e3f0f8" },
        sun: "#f5b82e",
        line: "#e4e7e2",
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.75rem" },
      boxShadow: {
        card: "0 1px 2px rgba(13,36,51,.06), 0 12px 32px -12px rgba(13,36,51,.18)",
        lift: "0 2px 4px rgba(13,36,51,.06), 0 24px 48px -16px rgba(13,36,51,.28)",
        glass: "0 8px 32px -8px rgba(13,36,51,.18)",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        marqueeRev: { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
        kenburns: { from: { transform: "scale(1.02)" }, to: { transform: "scale(1.12)" } },
        fill: { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      },
      animation: {
        marquee: "marquee 60s linear infinite",
        marqueeRev: "marqueeRev 60s linear infinite",
        kenburns: "kenburns 7s ease-out forwards",
        fill: "fill 6s linear forwards",
        floaty: "floaty 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
