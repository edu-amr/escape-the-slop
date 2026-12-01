import { Archivo } from "next/font/google";
import localFont from "next/font/local";

const generalSans = localFont({
  src: "./fonts/general-sans.woff2",
  weight: "200 700",
  variable: "--font-general-sans",
  display: "swap",
});

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  weight: "variable",
  variable: "--font-display",
  display: "swap",
});

const pixelifySans = localFont({
  src: "./fonts/pixelify-sans.woff2",
  weight: "400 700",
  variable: "--font-pixelify-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontVariables = `${generalSans.variable} ${display.variable} ${pixelifySans.variable} ${geistMono.variable}`;
