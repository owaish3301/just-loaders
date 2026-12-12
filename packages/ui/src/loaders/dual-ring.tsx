import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const DUAL_RING_CSS = `
.ld-dual-ring {
  width: 100%;
  height: 100%;
  display: block;
  animation: ld-dual-ring-spin calc(1s / var(--loader-speed, 1)) linear infinite;
}

.ld-dual-ring__arcs {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-dasharray: 28 22;
}

.ld-loader[data-paused="true"] .ld-dual-ring {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-dual-ring {
    animation: none;
  }
}

@keyframes ld-dual-ring-spin {
  to {
    transform: rotate(360deg);
  }
}
`;

export function DualRing(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-dual-ring" css={DUAL_RING_CSS} />
      <svg className="ld-dual-ring" viewBox="0 0 24 24">
        <circle
          className="ld-dual-ring__arcs"
          cx="12"
          cy="12"
          r="8.5"
          pathLength={100}
        />
      </svg>
    </Loader>
  );
}
