// Показва какво още не е попълнено: заместители, празни линкове и липсваща карта.
// Пусни с `npm run proverka`. С --strict спира с грешка, ако има нещо (за преди пускане).
import { existsSync, readFileSync } from "node:fs";

const file = "content/sait.ts";
const lines = readFileSync(file, "utf8").split("\n");
const problemi = [];

lines.forEach((line, i) => {
  if (line.trim().startsWith("*") || line.trim().startsWith("//")) return;
  if (/\[(ПОПЪЛНИ|ЧАС)\]/.test(line)) problemi.push(`${file}:${i + 1}  заместител: ${line.trim()}`);
  if (/\blink:\s*""/.test(line)) problemi.push(`${file}:${i + 1}  празен линк (бутонът показва „скоро“): ${line.trim()}`);
});
if (!existsSync("public/karta.svg")) problemi.push("public/karta.svg  липсва (сайтът показва „Картата ще бъде добавена скоро“)");

if (problemi.length) {
  console.log(`Остават ${problemi.length} неща за попълване:\n`);
  for (const p of problemi) console.log("  " + p);
  if (process.argv.includes("--strict")) process.exit(1);
} else {
  console.log("Всичко е попълнено.");
}
