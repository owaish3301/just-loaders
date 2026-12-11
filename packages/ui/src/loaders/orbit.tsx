import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const ORBIT_CSS = `
.ld-orbit {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-orbit__ring {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.5;
  opacity: 0.28;
}

.ld-orbit__dot {
  fill: var(--loader-color);
}

.ld-orbit__spin {
  transform-box: view-box;
  transform-origin: center;
  animation: ld-orbit-turn calc(var(--loader-speed, 1) * 1.1s) linear infinite;
}

.ld-loader[data-paused="true"] .ld-orbit__spin {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-orbit__spin {
    animation: none;
  }
}

@keyframes ld-orbit-turn {
  to {
    transform: rotate(360deg);
  }
}
`;

export function Orbit(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-orbit" css={ORBIT_CSS} />
      <svg className="ld-orbit" viewBox="0 0 24 24">
        <circle className="ld-orbit__ring" cx="12" cy="12" r="8" />
        <g className="ld-orbit__spin">
          <circle className="ld-orbit__dot" cx="12" cy="4" r="2" />
        </g>
      </svg>
    </Loader>
  );
}
