import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { sait } from "@/content/sait";
import { CVETOVE } from "@/lib/cvetove";

// Статично и при `output: "export"` (временното хостване на r630).
export const dynamic = "force-static";

// Картинката, която се показва при споделяне на линка. Прави се при build от текстовете в content/sait.ts.
export const alt = `${sait.nachalo.zaglavie}: ${sait.nachalo.data}, ${sait.nachalo.chas}, ${sait.nachalo.miasto}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const exo2 = await readFile(join(process.cwd(), "app/og/Exo2-Bold.ttf"));
const llpixel = await readFile(join(process.cwd(), "app/og/LLPixel.ttf"));
const consoleNeue = await readFile(join(process.cwd(), "app/og/ClassicConsoleNeue.ttf"));

const REDOVE = [2, 5, 9, 13, 17, 24, 28, 31, 5, 5];

/** Цвят на лента: червено долу вляво → зелено горе вдясно, както на плаката. */
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const [R, G] = [hex(CVETOVE.red), hex(CVETOVE.green)];
function cvqt(k: number, red: number) {
  const t = Math.min(1, Math.max(0, (k / 30) * 0.7 + (1 - red / 9) * 0.55 - 0.15));
  const c = R.map((v, i) => Math.round(v + (G[i] - v) * t));
  return `rgb(${c.join(",")})`;
}

export default function Image() {
  const { nachalo } = sait;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: CVETOVE.bg, position: "relative" }}>
        {/* Елхата от еквалайзер ленти, както на плаката. */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, position: "absolute", left: 0, bottom: 0 }}>
          {REDOVE.map((n, r) => (
            <div key={r} style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: n }, (_, k) => (
                <div
                  key={k}
                  style={{
                    width: 10,
                    height: 52,
                    background: cvqt(k, r),
                    opacity: 0.8,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            marginLeft: 470,
            color: CVETOVE.fg,
          }}
        >
          <div
            style={{
              fontFamily: "LLPixel",
              fontSize: 56,
              alignSelf: "flex-start",
              backgroundImage: `linear-gradient(90deg, ${CVETOVE.pxGreen}, ${CVETOVE.pxMid}, ${CVETOVE.pxRed})`,
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {nachalo.nadZaglavie}
          </div>
          <div style={{ fontFamily: "Classic Console Neue", fontSize: 96, lineHeight: 1, marginTop: 16 }}>{nachalo.zaglavie}</div>
          <div style={{ fontFamily: "Classic Console Neue", fontSize: 44, marginTop: 36, color: CVETOVE.muted }}>
            {`${nachalo.data} · ${nachalo.chas} · ${nachalo.miasto}`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Exo 2", data: exo2, weight: 700, style: "normal" },
        { name: "LLPixel", data: llpixel, weight: 400, style: "normal" },
        { name: "Classic Console Neue", data: consoleNeue, weight: 400, style: "normal" },
      ],
    },
  );
}
