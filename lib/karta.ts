import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type Karta = { src: string; width: number; height: number } | null;

/**
 * Чете public/karta.svg при build. Размерите идват от viewBox (или width/height),
 * за да не скача страницата, докато картата се зарежда. Ако файлът липсва, връща null
 * и страницата показва, че картата предстои.
 */
export function chetiKarta(): Karta {
  const path = join(process.cwd(), "public", "karta.svg");
  if (!existsSync(path)) return null;

  const svg = readFileSync(path, "utf8");
  const tag = svg.match(/<svg\b[^>]*>/i)?.[0] ?? "";
  const attr = (name: string) => tag.match(new RegExp(`\\s${name}=["']([^"']+)["']`, "i"))?.[1];

  const viewBox = attr("viewBox")?.trim().split(/[\s,]+/).map(Number);
  let width = viewBox?.[2];
  let height = viewBox?.[3];
  if (!width || !height) {
    width = parseFloat(attr("width") ?? "");
    height = parseFloat(attr("height") ?? "");
  }
  if (!Number.isFinite(width) || !Number.isFinite(height) || !width || !height) {
    width = 1600;
    height = 900;
  }

  // Версията в адреса кара браузъра да изтегли новата карта след смяна на файла.
  const version = createHash("sha256").update(svg).digest("hex").slice(0, 10);
  return { src: `/karta.svg?v=${version}`, width: Math.round(width), height: Math.round(height) };
}
