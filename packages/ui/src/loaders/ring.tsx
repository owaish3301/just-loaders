import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const RING_CSS = `
.ld-ring {
  width: 100%;
  height: 100%;
  display: block;
  animation: ld-ring-spin calc(1.8s / var(--loader-speed, 1)) linear infinite;
}

.ld-ring__track,
.ld-ring__arc {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 2.2;
}

.ld-ring__track {
  opacity: 0.2;
}

.ld-ring__arc {
  stroke-linecap: round;
  stroke-dasharray: 8 92;
  animation: ld-ring-dash calc(1.4s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-ring,
.ld-loader[data-paused="true"] .ld-ring__arc {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-ring,
  .ld-ring__arc {
    animation: none;
  }

  .ld-ring__arc {
    stroke-dasharray: 35 65;
  }
}

@keyframes ld-ring-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes ld-ring-dash {
  0% {
    stroke-dasharray: 8 92;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 64 36;
    stroke-dashoffset: -24;
  }

  100% {
    stroke-dasharray: 8 92;
    stroke-dashoffset: -100;
  }
}
`;

export function Ring(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-ring" css={RING_CSS} />
      <svg className="ld-ring" viewBox="0 0 24 24">
        <circle className="ld-ring__track" cx="12" cy="12" r="8.5" />
        <circle
          className="ld-ring__arc"
          cx="12"
          cy="12"
          r="8.5"
          pathLength={100}
        />
      </svg>
    </Loader>
  );
}
