import { notFound } from "next/navigation";

import { ogImage } from "@/lib/og";
import { SQUARE_SIZE } from "@/lib/share";
import { isLocale, LOCALES } from "@/lib/site";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return ogImage(lang, SQUARE_SIZE);
}
