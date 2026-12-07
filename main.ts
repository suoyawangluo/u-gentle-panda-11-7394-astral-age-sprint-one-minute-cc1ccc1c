// main.ts — entrypoint for "Astral Age Sprint: One Minute of Star Magic".
// The video (video.mp4) was made before entry by build-video.sh, which lives
// in this repository with its sources (scenes/ and the clip prompts).
// This program only hands in the judge's sheet: it copies keyframes.jpg
// (the 8-still sheet of video.mp4, made with the exact ffmpeg commands in
// RULES.txt) to $MAKEFUN_OUTPUT_DIR/entry.png and prints that path.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const sheet = join(repoDir, "keyframes.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const out = join(outDir, "entry.png");

if (!existsSync(sheet)) {
  throw new Error(`keyframes.jpg not found in ${repoDir}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(sheet, out);
const bytes = statSync(out).size;
if (bytes !== statSync(sheet).size || bytes === 0) {
  throw new Error(`entry.png copy failed (wrote ${bytes} bytes)`);
}
console.log(out);
