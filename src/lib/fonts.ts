import { IBM_Plex_Mono as FontMono, IBM_Plex_Sans as FontSans } from "next/font/google";

export const fontSans = FontSans({
  weight: "variable",
  display: "swap",
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
});

export const fontMono = FontMono({
  weight: ["400", "500", "600"],
  preload: false,
  display: "swap",
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
});
