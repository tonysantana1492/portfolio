import localFont from "next/font/local";

export const fontSans = localFont({
  src: "../assets/fonts/plex-sans.woff2",
  weight: "100 700",
  display: "swap",
  variable: "--font-ibm-plex-sans",
});
export const fontMono = localFont({
  src: [
    { path: "../assets/fonts/plex-mono.woff2", weight: "400" },
    { path: "../assets/fonts/plex-mono-medium.woff2", weight: "500" },
  ],
  preload: false,
  display: "swap",
  variable: "--font-ibm-plex-mono",
});
