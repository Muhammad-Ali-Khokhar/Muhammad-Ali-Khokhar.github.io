// Workaround for a Next.js 16.5 static export bug on Windows: segment prefetch files are written
// as nested folders instead of dotted names. Moves them back. No-op on Linux/macOS.
import { readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

if (process.platform !== "win32") process.exit(0);

const out = "out";
let moved = 0;

/** All files under `dir`. */
function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

/** Flatten every `__next.*` folder found under `dir`. */
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.") && name !== "__next._tree.txt") {
      for (const file of files(path)) {
        const flat = `${name}.${relative(path, file).split(sep).join(".")}`;
        renameSync(file, join(dir, flat));
        moved += 1;
      }
      rmSync(path, { recursive: true });
    } else if (name !== "_next") {
      walk(path);
    }
  }
}

walk(out);
if (moved) console.log(`fix-windows-segments: renamed ${moved} prefetch files`);
