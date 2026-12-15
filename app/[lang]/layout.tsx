import "../globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Viewport } from "next";

import { SmoothScroll } from "@/components/smooth-scroll";
import { HTML_LANG, isLocale } from "@/lib/site";
import { CrispChat } from "@/scripts/crisp-chat";

import { fontVariables } from "../fonts";

export const viewport: Viewport = {
  themeColor: "#141414",
  colorScheme: "dark",
};

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <html
      lang={isLocale(lang) ? HTML_LANG[lang] : "pt-BR"}

      className={fontVariables}
    >
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        <SmoothScroll />
        <CrispChat />
      </body>
    </html>
  );
}
