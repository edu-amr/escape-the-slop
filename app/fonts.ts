import localFont from "next/font/local";

/** Archivo: títulos (500) e texto corrido (400), como no sistema de referência. */
const sans = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font-sans-brand",
  display: "swap",
});

/** PT Mono: rótulos, contadores, atalhos e dados. */
const mono = localFont({
  src: "./fonts/pt-mono.woff2",
  weight: "400",
  variable: "--font-mono-brand",
  display: "swap",
});

/** Só a página 404 usa a Geist Mono. */
const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontVariables = `${sans.variable} ${mono.variable} ${geistMono.variable}`;
