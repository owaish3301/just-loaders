import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const ZIGZAG_CSS = `
.ld-zigzag {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-zigzag__track,
.ld-zigzag__line {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ld-zigzag__track {
  opacity: 0.22;
}

.ld-zigzag__line {
  stroke-dasharray: 24 110;
  animation: ld-zigzag-draw calc(1.1s / var(--loader-speed, 1)) cubic-bezier(0.35, 0.1, 0.65, 0.9) infinite;
}

.ld-loader[data-paused="true"] .ld-zigzag__line {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-zigzag__line {
    animation: none;
    stroke-dasharray: none;
  }
}

@keyframes ld-zigzag-draw {
  0% {
    stroke-dashoffset: 25;
  }

  100% {
    stroke-dashoffset: -101;
  }
}
`;

const ZIGZAG_PATH = "M2 16 L7 8 L12 16 L17 8 L22 16";

export function Zigzag(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-zigzag" css={ZIGZAG_CSS} />
      <svg className="ld-zigzag" viewBox="0 0 24 24">
        <path className="ld-zigzag__track" d={ZIGZAG_PATH} />
        <path className="ld-zigzag__line" pathLength={100} d={ZIGZAG_PATH} />
      </svg>
    </Loader>
  );
}
