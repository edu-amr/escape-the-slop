import { notFound } from "next/navigation";

import { ogImage } from "@/lib/og";
import { TWITTER_SIZE } from "@/lib/share";
import { isLocale, LOCALES } from "@/lib/site";

export const size = TWITTER_SIZE;
export const contentType = "image/png";
export const alt = "Escape the Slop";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return ogImage(lang, TWITTER_SIZE);
}
