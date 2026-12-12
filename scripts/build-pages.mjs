import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, unlinkSync } from "node:fs";
import { createRequire } from "node:module";

// Wrangler also looks outside the upload directory for Pages Functions.
if (existsSync("functions")) {
  throw new Error("This release is static. Review the functions directory before deploying.");
}

const require = createRequire(import.meta.url);
execFileSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  env: { ...process.env, ATLAS_STATIC_EXPORT: "1" },
  stdio: "inherit",
});

const required = new Set([
  "index.html", "404.html", "_not-found.html", "index.txt", "_not-found.txt",
  "demos/seal-index/index.html", "demos/scroll-draw-path/index.html",
  "favicon.ico", "favicon.svg", "apple-touch-icon.png", "site.webmanifest",
  "icon-192.png", "icon-512.png", "icon-512-maskable.png",
]);
const browserAssets = [
  /^_next\/static\/chunks\/[\w.~-]+\.(?:css|js)$/,
  /^_next\/static\/media\/[\w.~-]+\.woff2$/,
  /^_next\/static\/[\w-]+\/_(?:build|clientMiddleware|ssg)Manifest\.js$/,
  /^(?:_not-found\/)?__next\.(?:__PAGE__|_not-found|_full|_head|_index|_tree)\.txt$/,
  /^_not-found\/__next\._not-found\/__PAGE__\.txt$/,
];

function checkExport(prefix = "") {
  let count = 0;
  for (const entry of readdirSync(`out/${prefix}`, { withFileTypes: true })) {
    const path = prefix + entry.name;
    if (entry.isDirectory()) {
      count += checkExport(path + "/");
      continue;
    }
    if (!entry.isFile()) throw new Error(`Unexpected link or special file: ${path}`);
    if (path === "demos/README.md" || path === "favicon-head.html") {
      unlinkSync(`out/${path}`);
      continue;
    }
    if (!required.delete(path) && !browserAssets.some((pattern) => pattern.test(path))) {
      throw new Error(`Unexpected export file: ${path}. Review it before changing the allowlist.`);
    }
    count++;
  }
  return count;
}

const count = checkExport();
if (required.size) throw new Error(`Missing export files: ${[...required].join(", ")}`);
console.log(`Checked ${count} static files in out/. Review before uploading.`);
