import type { ReactNode } from "react";
import { loaderCssVars } from "@repo/ui/shared/css-vars";
import { StyleTag } from "@repo/ui/shared/style-tag";
import { LOADER_DEFAULT_LABEL, type LoaderProps } from "@repo/ui/shared/types";

const SHELL_STYLE_ID = "ld-loader-shell";

const SHELL_CSS = `
.ld-loader {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--loader-size, 1em);
  height: var(--loader-size, 1em);
  line-height: 0;
  vertical-align: middle;
}

.ld-loader__graphic {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.ld-loader__label {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.ld-loader[data-paused="true"],
.ld-loader[data-paused="true"] * {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-loader__graphic,
  .ld-loader__graphic * {
    animation: none !important;
    transition: none !important;
  }

  .ld-loader {
    animation: ld-loader-reduced 1.6s ease-in-out infinite;
  }
}

@keyframes ld-loader-reduced {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.45;
  }
}
`;

export function Loader({
  size,
  color,
  speed,
  label = LOADER_DEFAULT_LABEL,
  paused = false,
  className,
  style,
  children,
}: LoaderProps & { children?: ReactNode }) {
  return (
    <span
      role="status"
      className={className ? `ld-loader ${className}` : "ld-loader"}
      style={{ ...loaderCssVars({ size, color, speed }), ...style }}
      data-paused={paused ? "true" : undefined}
    >
      <StyleTag id={SHELL_STYLE_ID} css={SHELL_CSS} />
      <span className="ld-loader__graphic" aria-hidden="true">
        {children}
      </span>
      <span className="ld-loader__label">{label}</span>
    </span>
  );
}
