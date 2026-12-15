import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { DICTIONARIES } from "@/data/i18n";
import { OG_SIZE, SQUARE_SIZE } from "@/lib/share";
import { AUTHOR, type Locale, SITE_NAME } from "@/lib/site";

export async function ogImage(locale: Locale, size = OG_SIZE) {
  const { headline, subtitle } = DICTIONARIES[locale].share;
  const square = size.height === SQUARE_SIZE.height;
  const [bg, font, mascot] = await Promise.all([
    readFile(join(process.cwd(), "lib/og-lagoon.jpg")),
    readFile(join(process.cwd(), "app/fonts/archivo.ttf")),
    readFile(join(process.cwd(), "public/riivo-mascot.png")),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        ...size,
        padding: square ? "88px 80px 112px" : "58px 72px 66px",
        backgroundColor: "#141414",
        backgroundImage: `url(data:image/jpeg;base64,${bg.toString("base64")})`,
        backgroundSize: "100% 100%",
        color: "#fff",
        fontFamily: "Archivo",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${mascot.toString("base64")}`}
          alt=""
          width={88}
          height={61}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 32,
            letterSpacing: -1,
          }}
        >
          <span>{SITE_NAME}</span>
          <span style={{ fontSize: 24, color: "#bdd5dc" }}>by {AUTHOR.name}</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: square ? 48 : 28 }}>
        <div
          style={{
            fontSize: square ? 152 : 106,
            letterSpacing: "-0.045em",
            lineHeight: 1,
            maxWidth: square ? (locale === "pt-br" ? 720 : 930) : 1056,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontSize: square ? 52 : 38,
            letterSpacing: "-0.015em",
            lineHeight: 1.2,
            maxWidth: square ? 960 : 740,
            color: "#e9fff8",
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Archivo", data: font, style: "normal" }] },
  );
}
