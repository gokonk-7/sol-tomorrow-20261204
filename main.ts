// sol-tomorrow-20261204 — make.fun "SOL Tomorrow: The Sharpest Call Wins"
// Writes one SOL price call for Saturday 5 December 2026 to /output/entry.txt.
//
// Self-contained and deterministic: the grading sandbox has no network, so the
// call is embedded as a constant below. It is grounded in the live market data
// of 4 Dec 2026 ~17:25 WIB: SOL $67.29, +2.89% in 24h, after a week-long slide
// in daily closes from ~$72.50 down to ~$67.30 — now bouncing off the $67 area.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "SOL extends its bounce to $69–$70 tomorrow, riding the +2.9% rebound off $67 support after a week-long slide from $72.50, as short-covering and dip-buying push it back into the $69–$70 zone; invalidated by a daily close back below $66.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
console.log(`Wrote ${CALL.length} chars to /output/entry.txt`);
