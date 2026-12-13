import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

function uiRoot() {
  const candidates = [
    join(process.cwd(), "packages/ui/src"),
    join(process.cwd(), "../../packages/ui/src"),
  ];
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) {
    throw new Error("Could not find the loader sources.");
  }
  return found;
}

function strip(source: string) {
  return source
    .replace(/\/\*\*[\s\S]*?\*\/\s*/, "")
    .replace(/import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*/g, "")
    .trim();
}

function read(relativePath: string) {
  return readFileSync(join(uiRoot(), relativePath), "utf8");
}

const shell = [
  'import { type CSSProperties, type ReactNode, type StyleHTMLAttributes } from "react";',
  strip(read("shared/types.ts")),
  strip(read("shared/css-vars.ts")),
  strip(read("shared/style-tag.tsx")),
  strip(read("shared/loader.tsx")),
].join("\n\n");

/** Shared shell prepended to every standalone loader file. */
export function standaloneShell() {
  return shell;
}

/** Stripped loader component body without the shared shell. */
export function loaderBody(fileName: string) {
  return strip(read(join("loaders", fileName)));
}

/** One file a visitor can paste into any React app. */
export function standaloneLoader(fileName: string) {
  return `${shell}\n\n${loaderBody(fileName)}\n`;
}
