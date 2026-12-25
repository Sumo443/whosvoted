import type { Config } from "tailwindcss";

// 議事記録・新聞のデータ面をお手本にした配色。
// 衆議院の記名投票では、賛成は白票、反対は青票を投じる。それをそのまま色にしている。
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F5F0",
        sheet: "#FFFFFF",
        ink: { DEFAULT: "#1A1A1A", soft: "#4A4A47", mute: "#76746E" },
        rule: { DEFAULT: "#D9D5CC", strong: "#1A1A1A" },
        nay: { DEFAULT: "#1F4E8C", tint: "#E6ECF4" },
        yea: { DEFAULT: "#FFFFFF", line: "#1A1A1A" },
        seal: "#C1272D",
      },
      fontFamily: {
        serif: ['"Hiragino Mincho ProN"', '"Yu Mincho"', "YuMincho", '"Noto Serif JP"', "serif"],
        sans: ['"Hiragino Sans"', '"Hiragino Kaku Gothic ProN"', '"Yu Gothic"', "YuGothic", "Meiryo", '"Noto Sans JP"', "sans-serif"],
      },
      borderRadius: { DEFAULT: "2px" },
      maxWidth: { page: "68rem", text: "40rem" },
    },
  },
  plugins: [],
};
export default config;
