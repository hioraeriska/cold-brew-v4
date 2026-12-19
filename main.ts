// Barista cold brew concentrate, weighed at every step: roast and
// grind size, filtered water temperature, a timed mid-steep stir,
// double paper strain without squeezing, then a measured serve.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts: string[] = [
  "100g coarse 900um med-dark coffee + 500g 4C filtered water (1:5) + 0.5g salt;",
  "stir 10s, seal 4C 16h, stir 5s at 8h.",
  "Paper-strain x2, never squeeze.",
  "Serve 1:1 100g+100g, 80g ice.",
];

const formula = parts.join(" ");
if (formula.length > 180) throw new Error("formula over 180-char cap");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
