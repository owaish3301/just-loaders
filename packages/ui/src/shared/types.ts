/**
 * Shared loader contract for @repo/ui.
 * Conventions: .cursor/rules/loader-library.mdc
 */
import type { CSSProperties } from "react";

/** Inherited text color, including a parent Tailwind `text-*` class. */
export const LOADER_DEFAULT_COLOR = "currentColor";

export const LOADER_DEFAULT_LABEL = "Loading";

export const LOADER_CSS_VARS = {
  size: "--loader-size",
  color: "--loader-color",
  speed: "--loader-speed",
} as const;

export type LoaderProps = {
  /** A number is pixels; a string is a CSS length passed through to `--loader-size`. */
  size?: number | string;
  /**
   * Written to `--loader-color`.
   * @default "currentColor"
   */
  color?: string;
  /** Playback speed multiplier (e.g. `1.5` is faster, `0.5` is slower) written to `--loader-speed`. */
  speed?: number | string;
  /**
   * Visually hidden accessible name announced by the shell.
   * @default "Loading"
   */
  label?: string;
  /** When true, the shell pauses animations. */
  paused?: boolean;
  /** Forwarded onto the root element. */
  className?: string;
  /** Forwarded onto the root element after the loader CSS variables. */
  style?: CSSProperties;
};
