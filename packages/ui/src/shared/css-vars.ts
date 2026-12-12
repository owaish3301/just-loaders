import type { CSSProperties } from "react";
import {
  LOADER_CSS_VARS,
  LOADER_DEFAULT_COLOR,
  type LoaderProps,
} from "@repo/ui/shared/types";

/** Maps loader props to the CSS variables consumed by loader styles. */
export function loaderCssVars({
  size,
  color = LOADER_DEFAULT_COLOR,
  speed,
}: Pick<LoaderProps, "size" | "color" | "speed">): CSSProperties {
  const vars: Record<string, string> = {
    [LOADER_CSS_VARS.color]: color,
  };

  if (size !== undefined) {
    vars[LOADER_CSS_VARS.size] = typeof size === "number" ? `${size}px` : size;
  }

  if (speed !== undefined) {
    vars[LOADER_CSS_VARS.speed] =
      typeof speed === "number" ? String(Math.max(0.05, speed)) : speed;
  }

  // An explicit color also sets `color` so SVG `currentColor` matches the variable.
  // `currentColor` is left unset here so it inherits from the parent.
  if (color !== LOADER_DEFAULT_COLOR) {
    vars.color = color;
  }

  return vars as CSSProperties;
}
