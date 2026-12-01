import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { DICTIONARIES } from "@/data/i18n";
import { LIBS } from "@/data/libs";
import { type Locale, SITE_NAME } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };

const read = (file: string) => readFile(join(process.cwd(), "lib", file));

export async function ogImage(locale: Locale) {
  const dict = DICTIONARIES[locale];
  const [bg, font, dog] = await Promise.all([
    read("og-bg.jpg"),
    read("plaza-og.ttf"),
    read("riivo-dog.png"),
  ]);
  const line = "rgba(255,255,255,0.22)";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        color: "#fff",
        fontFamily: "Plaza",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/jpeg;base64,${bg.toString("base64")}`}
        alt=""
        width={1200}
        height={630}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          objectFit: "cover",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          background:
            "linear-gradient(to top, rgba(26,20,19,0.9), rgba(26,20,19,0.5) 50%, rgba(26,20,19,0.1))",
        }}
      />
      {[400, 800].map((left) => (
        <div
          key={left}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left,
            width: 1,
            background: line,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 56,
          right: 56,
          borderLeft: `1px solid ${line}`,
          borderRight: `1px solid ${line}`,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "52px 96px 56px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`data:image/png;base64,${dog.toString("base64")}`}
              alt=""
              width={44}
              height={44}
            />
            <span style={{ fontFamily: "sans-serif", fontSize: 26, opacity: 0.9 }}>
              by riivo
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 18px",
              border: "1px solid rgba(255,255,255,0.5)",
              borderRadius: 10,
              fontFamily: "sans-serif",
              fontSize: 24,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 12, height: 12, background: "#e48c82" }} />
            <span style={{ color: "#e48c82" }}>{LIBS.length}</span>
            <span>{dict.kicker}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontSize: 138,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: -6,
              maxWidth: 940,
            }}
          >
            {SITE_NAME}
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: 30,
              lineHeight: 1.35,
              maxWidth: 880,
              opacity: 0.92,
            }}
          >
            {`${dict.lede.split(". ")[0].replace(/\.$/, "")}.`}
          </div>
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [{ name: "Plaza", data: font, weight: 800, style: "normal" }],
    },
  );
}
