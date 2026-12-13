import type { StyleHTMLAttributes } from "react";

export function StyleTag({ id, css }: { id: string; css: string }) {
  // Typed as StyleHTMLAttributes so React 18 TypeScript accepts it while
  // React 19 still receives `href` and `precedence` for style deduplication.
  const attrs = {
    id,
    href: id,
    precedence: "default",
  } as StyleHTMLAttributes<HTMLStyleElement>;

  return <style {...attrs}>{css}</style>;
}
