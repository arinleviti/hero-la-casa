import localFont from "next/font/local";

// I font sono file locali (src/app/fonts) e non più "next/font/google":
// il download da Google durante la build su Netlify falliva a caso.

export const geistSans = localFont({
  src: "./fonts/geist-variable.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});

export const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-variable.woff2", weight: "100", style: "normal" },
    { path: "./fonts/montserrat-variable.woff2", weight: "400", style: "normal" },
    { path: "./fonts/montserrat-variable.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
});

export const oswald = localFont({
  src: [
    { path: "./fonts/oswald-variable.woff2", weight: "300", style: "normal" },
    { path: "./fonts/oswald-variable.woff2", weight: "400", style: "normal" },
    { path: "./fonts/oswald-variable.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-oswald",
});

export const anton = localFont({
  src: "./fonts/anton.woff2",
  weight: "400",
  variable: "--font-anton",
});

export const alfaSlab = localFont({
  src: "./fonts/alfa-slab-one.woff2",
  weight: "400",
  variable: "--font-alfa-slab",
});

export const kalam = localFont({
  src: [
    { path: "./fonts/kalam-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/kalam-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/kalam-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-kalam",
});
