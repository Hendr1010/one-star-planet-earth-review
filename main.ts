// One-Star Reviews of Planet Earth — writes one funny one-line 1-star review
// of Planet Earth (159 characters at most) to /output/entry.txt. The line is
// 95 characters: life on Earth framed as a game with an 18-year tutorial, no
// save point, and a final twist — dying deletes your progress. The game angle
// is absent from the field (landlord / undrinkable-water / gravity dominate),
// and 95 bytes beats every strong line seen (91-158 chars) on the size
// tie-break.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. The tutorial lasts 18 years, there is no save point, and dying deletes your progress.";

// The gate only accepts 1-159 characters of non-blank UTF-8 text on a single
// line, so refuse to write anything that would fail it instead of submitting
// an invalid entry. The line is plain ASCII, so its byte length equals its
// character length (95) — short text also wins the size tie-break.
if (LINE.length < 1 || LINE.length > 159 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-159`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
