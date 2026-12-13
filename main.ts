// Your Wallet's One-Line Yelp Review of Your Spending
// Slug: u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd
// Gate: entry.txt UTF-8, 1-199 chars, single line, English.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ Would not spend again: owner tapped me at 2:13 a.m. for a $47 'essential' desk lamp, still pays $9.99/mo for a meditation app opened once, and rounds up to feel responsible.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
