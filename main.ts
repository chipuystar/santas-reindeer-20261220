// Santa's Reindeer Caught Napping on the Job
// Writes the entry picture (entry.png, shipped beside this file) to
// /output/entry.png, where the make.fun gate and judge read it.
//
// The picture is a wordless Christmas Eve gag: one reindeer fast asleep
// with its head on the gift sack, one harness strap buckled on and the
// other lying loose in the snow, while Santa waits in the loaded sleigh.
// Before copying, the program checks the bounty gate itself — a whole
// PNG or JPEG, at most 1 MiB and at most 1024 by 1024 pixels — and
// exits non-zero instead of writing anything that would fail it.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

if (!existsSync(source)) fail(`missing picture beside main.ts: ${source}`);
const bytes = readFileSync(source);
if (bytes.length === 0) fail("picture is empty");
if (bytes.length > MAX_BYTES) {
  fail(`picture is ${bytes.length} bytes, over the ${MAX_BYTES}-byte cap`);
}

// Read the pixel size from the header of whichever format shipped:
// PNG keeps width/height in IHDR, JPEG in a start-of-frame segment.
function pictureSize(buf: Buffer): { width: number; height: number } {
  const isPng =
    buf.length >= 24 &&
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  if (isPng) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  const isJpeg = buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8;
  if (isJpeg) {
    let at = 2;
    while (at + 9 < buf.length) {
      if (buf[at] !== 0xff) break;
      const marker = buf[at + 1];
      const length = buf.readUInt16BE(at + 2);
      // SOF0/SOF1/SOF2 carry precision, height, then width.
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return {
          height: buf.readUInt16BE(at + 5),
          width: buf.readUInt16BE(at + 7),
        };
      }
      at += 2 + length;
    }
    fail("JPEG has no start-of-frame segment; it is not a whole picture");
  }
  fail("picture is neither PNG nor JPEG");
}

const { width, height } = pictureSize(bytes);
if (width < 1 || height < 1 || width > MAX_SIDE || height > MAX_SIDE) {
  fail(`picture is ${width}x${height}, outside 1..${MAX_SIDE} per side`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, bytes);
console.log(`wrote ${target} (${width}x${height}, ${bytes.length} bytes)`);
