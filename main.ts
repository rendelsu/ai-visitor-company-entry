import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const entry = `Deploy Day Letters. Sold to: Solo SaaS founders who ship every week and dread writing the changelog. Price: $12 per release.
The page: Deploy Day Letters / Your git log, translated for the people who pay you. / For solo SaaS founders who ship every week and dread writing the changelog. You built the…
The Visitor, 74 out of 100: A before and after is nice, but I still don't know what I hand over; is it the whole log or only the commits you pick?
The page now: Deploy Day Letters / Your git log, translated for the people who pay you. / For solo SaaS founders who ship every week and dread writing the changelog. $12 per release. / You hand over the whole log since your last release - every commit, unfiltered. Do not pick or tidy first; picking what matters to customers is our job. Commit subjects are enough: no repo access, no code, nothing…
The Visitor, 88 out of 100, it stays: The whole log, unfiltered, that answers it. Paste it, pay twelve dollars, see the note. Who is behind it?`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
