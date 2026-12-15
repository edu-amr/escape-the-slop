import { Archivo, PT_Mono } from "next/font/google";
import localFont from "next/font/local";

/** Archivo: títulos (500) e texto corrido (400), como no sistema de referência. */
const sans = Archivo({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-sans-brand",
  display: "swap",
});

/** PT Mono: rótulos, contadores, atalhos e dados. */
const mono = PT_Mono({
  subsets: ["latin"],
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
